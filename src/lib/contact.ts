import {
  formatSlotLabel,
  parseConsultationSlotId,
} from '@/lib/consultation-slots';

export const CONTACT_TO_EMAIL = 'clickops.chat@gmail.com';

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  consultationSlot: string;
  message: string;
}

export function validateContactPayload(
  body: unknown
): { ok: true; data: ContactPayload } | { ok: false; message: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, message: 'Invalid request body' };
  }

  const raw = body as Record<string, unknown>;
  const pick = (key: keyof ContactPayload) =>
    typeof raw[key] === 'string' ? (raw[key] as string).trim() : '';

  const data: ContactPayload = {
    name: pick('name'),
    email: pick('email'),
    company: pick('company'),
    phone: pick('phone'),
    service: pick('service'),
    budget: pick('budget'),
    consultationSlot: pick('consultationSlot'),
    message: pick('message'),
  };

  if (!data.name) return { ok: false, message: 'Name is required' };
  if (!data.email) return { ok: false, message: 'Email is required' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { ok: false, message: 'Please enter a valid email' };
  }
  if (!data.phone) return { ok: false, message: 'Phone number is required' };
  if (!data.service) return { ok: false, message: 'Please select a service' };
  if (!data.budget) return { ok: false, message: 'Please select a budget range' };
  if (!data.consultationSlot) {
    return { ok: false, message: 'Please choose a consultation time' };
  }
  const slot = parseConsultationSlotId(data.consultationSlot);
  if (!slot) {
    return { ok: false, message: 'Please choose a valid consultation time' };
  }
  if (!data.message) return { ok: false, message: 'Message is required' };

  if (data.message.length > 8000) {
    return { ok: false, message: 'Message is too long' };
  }

  return { ok: true, data };
}

function consultationLabel(data: ContactPayload): string {
  const slot = parseConsultationSlotId(data.consultationSlot);
  if (!slot) return data.consultationSlot;
  return formatSlotLabel(slot.ymd, slot.h, slot.m);
}

export function formatReceivedAt(date: Date): string {
  return (
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Yangon',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date) + ' MMT'
  );
}

export function shouldSendVisitorConfirmation(): boolean {
  const raw = process.env.BOOKING_SEND_VISITOR_CONFIRMATION?.trim().toLowerCase();
  if (!raw) return true;
  return raw !== 'false' && raw !== '0' && raw !== 'off';
}

export function formatContactEmailText(data: ContactPayload, createdAt?: Date): string {
  return [
    'New ClickOps consultation booking',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || '—'}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    `Consultation: ${consultationLabel(data)}`,
    `Received: ${formatReceivedAt(createdAt ?? new Date())}`,
    '',
    'Message:',
    data.message,
  ].join('\n');
}

export function formatContactEmailHtml(data: ContactPayload, createdAt?: Date): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px;color:#6b7280;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 12px;color:#111827">${escapeHtml(value)}</td></tr>`;

  return `<!DOCTYPE html>
<html>
<body style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#111827">
  <p style="margin:0 0 16px"><strong>New ClickOps consultation booking</strong></p>
  <table style="border-collapse:collapse;border:1px solid #e5e7eb">
    ${row('Name', data.name)}
    ${row('Email', data.email)}
    ${row('Company', data.company || '—')}
    ${row('Phone', data.phone)}
    ${row('Service', data.service)}
    ${row('Budget', data.budget)}
    ${row('Consultation', consultationLabel(data))}
    ${row('Received', formatReceivedAt(createdAt ?? new Date()))}
  </table>
  <p style="margin:20px 0 8px;color:#6b7280">Message</p>
  <p style="margin:0;white-space:pre-wrap">${escapeHtml(data.message)}</p>
</body>
</html>`;
}

export function formatVisitorConfirmationText(data: ContactPayload): string {
  return [
    `Hi ${data.name},`,
    '',
    'Your ClickOps consultation is reserved.',
    '',
    consultationLabel(data),
    '',
    'We will reply within one business day with the meeting details.',
    '',
    'ClickOps',
  ].join('\n');
}

export function formatVisitorConfirmationHtml(data: ContactPayload): string {
  return `<!DOCTYPE html>
<html>
<body style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#111827">
  <p style="margin:0 0 12px">Hi ${escapeHtml(data.name)},</p>
  <p style="margin:0 0 12px">Your ClickOps consultation is reserved.</p>
  <p style="margin:0 0 12px"><strong>${escapeHtml(consultationLabel(data))}</strong></p>
  <p style="margin:0">We will reply within one business day with the meeting details.</p>
</body>
</html>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}