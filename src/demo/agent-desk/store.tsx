'use client';

import { useEffect, useSyncExternalStore } from 'react';
import type {
  Appointment,
  DeskState,
  DocKey,
  Faq,
  FaqTopic,
  Lang,
  ListingStatus,
  OwnerAnswer,
  Stage,
} from './model';
import { SEED } from './seed';

const STORAGE_KEY = 'myanmar-agent-desk-v1';

let memory: DeskState = SEED;
const listeners = new Set<() => void>();
let didLoad = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return memory;
}

function getServerSnapshot() {
  return SEED;
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, state: memory }));
  } catch {
    /* The desk still works for this visit if storage is blocked. */
  }
}

function isDeskState(value: unknown): value is DeskState {
  if (!value || typeof value !== 'object') return false;
  const state = value as DeskState;
  return (
    (state.lang === 'en' || state.lang === 'my') &&
    typeof state.assignee === 'string' &&
    Array.isArray(state.faqs) &&
    Array.isArray(state.listings) &&
    Array.isArray(state.leads) &&
    Array.isArray(state.appointments) &&
    Array.isArray(state.ownerChecks) &&
    Array.isArray(state.commissions) &&
    !!state.docs &&
    typeof state.docs === 'object'
  );
}

export function loadDesk() {
  if (didLoad || typeof window === 'undefined') return;
  didLoad = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { v?: number; state?: unknown };
    if (parsed.v !== 1 || !isDeskState(parsed.state)) return;
    memory = { ...parsed.state, matchLeadId: parsed.state.matchLeadId ?? null };
    emit();
  } catch {
    return;
  }
}

function commit(recipe: (state: DeskState) => DeskState) {
  const base = memory === SEED ? structuredClone(SEED) : memory;
  memory = recipe(base);
  persist();
  emit();
}

export function useDeskState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function DeskProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    loadDesk();
  }, []);
  return children;
}

export function setLang(lang: Lang) {
  commit((state) => ({ ...state, lang }));
}

export function setAssignee(assignee: string) {
  commit((state) => ({ ...state, assignee }));
}

export function setMatchLead(matchLeadId: string | null) {
  commit((state) => ({ ...state, matchLeadId }));
}

export function resetDesk() {
  memory = structuredClone(SEED);
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  emit();
}

export function saveFaq(faq: Faq) {
  commit((state) => {
    const exists = state.faqs.some((item) => item.id === faq.id);
    return {
      ...state,
      faqs: exists ? state.faqs.map((item) => (item.id === faq.id ? faq : item)) : [faq, ...state.faqs],
    };
  });
}

export function patchListing(id: string, patch: Partial<{ status: ListingStatus; lastChecked: string }>) {
  commit((state) => ({
    ...state,
    listings: state.listings.map((item) => (item.id === id ? { ...item, ...patch } : item)),
  }));
}

export function patchLead(id: string, patch: Partial<{ stage: Stage; followUp: string | null }>) {
  commit((state) => ({
    ...state,
    leads: state.leads.map((item) => (item.id === id ? { ...item, ...patch } : item)),
  }));
}

export function addAppointment(appointment: Appointment) {
  commit((state) => ({ ...state, appointments: [...state.appointments, appointment] }));
}

export function addOwnerCheck(check: Omit<import('./model').OwnerCheck, 'id' | 'askedAt'> & { id?: string }) {
  commit((state) => ({
    ...state,
    ownerChecks: [
      {
        id: check.id ?? `oc-${crypto.randomUUID()}`,
        askedAt: '2026-12-14T10:00:00+07:00',
        listingId: check.listingId,
        agentId: check.agentId,
        slotDate: check.slotDate,
        slotTime: check.slotTime,
        answer: check.answer,
        note: check.note,
      },
      ...state.ownerChecks,
    ],
  }));
}

export function setOwnerAnswer(id: string, answer: OwnerAnswer, note: string) {
  commit((state) => ({
    ...state,
    ownerChecks: state.ownerChecks.map((item) => (item.id === id ? { ...item, answer, note } : item)),
  }));
}

export function toggleDoc(leadId: string, key: DocKey) {
  commit((state) => {
    const current = state.docs[leadId] ?? {};
    return {
      ...state,
      docs: { ...state.docs, [leadId]: { ...current, [key]: !current[key] } },
    };
  });
}

export function markCommission(id: string, status: 'pending' | 'paid') {
  commit((state) => ({
    ...state,
    commissions: state.commissions.map((item) => (item.id === id ? { ...item, status } : item)),
  }));
}

export function newFaq(topic: FaqTopic = 'other'): Faq {
  return {
    id: `faq-${crypto.randomUUID()}`,
    topic,
    qEn: '',
    qMy: '',
    aEn: '',
    aMy: '',
  };
}
