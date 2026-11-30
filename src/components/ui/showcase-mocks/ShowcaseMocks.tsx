import {
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Database,
  FileSpreadsheet,
  MapPin,
  MessageCircle,
  Paperclip,
  Search,
  Send,
  Smile,
  Wifi,
} from 'lucide-react';
import { WindowChrome } from '@/components/ui/WindowChrome';
import { cn } from '@/lib/utils';

const ENROLLMENT_ROWS = [
  {
    name: 'Aung Ko Ko',
    course: 'Web Development',
    status: 'Enrolled',
    payment: 'Paid',
    updated: '2m ago',
    statusTone: 'bg-emerald-500/10 text-emerald-700',
  },
  {
    name: 'Su Su Latt',
    course: 'AI Foundations',
    status: 'Qualified',
    payment: 'Pending',
    updated: '18m ago',
    statusTone: 'bg-brand-blue-light text-brand-blue',
  },
  {
    name: 'Min Thu',
    course: 'Basic Computer',
    status: 'Inquiry',
    payment: '—',
    updated: '1h ago',
    statusTone: 'bg-surface-secondary text-text-secondary',
  },
] as const;

export function EnrollmentDashboardMock({ className }: { className?: string }) {
  return (
    <WindowChrome title="eduautomate.app — Enrollments" className={cn('shadow-none ring-0', className)}>
      <div className="flex min-h-[280px] flex-col bg-surface sm:min-h-[320px]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-[11px] font-medium text-text-primary sm:text-xs">Enrollments</span>
            <span className="hidden text-[10px] text-text-tertiary sm:inline">/</span>
            <span className="hidden text-[10px] text-text-secondary sm:inline">November 2026</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="hidden items-center gap-1.5 rounded-md border border-border bg-surface-secondary/80 px-2 py-1 text-[10px] text-text-secondary sm:flex">
              <Search className="h-3 w-3" />
              <span>Search students…</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[10px] text-text-primary"
            >
              Status
              <ChevronDown className="h-3 w-3 text-text-tertiary" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-px border-b border-border/40 bg-border/40">
          {[
            { label: 'New inquiries', value: '24', delta: '+6' },
            { label: 'Qualified', value: '18', delta: '+3' },
            { label: 'Enrolled', value: '12', delta: '+2' },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface px-2 py-2 sm:px-3 sm:py-2.5">
              <p className="text-[9px] text-text-secondary sm:text-[10px]">{stat.label}</p>
              <p className="flex items-baseline gap-1 text-sm font-semibold tabular-nums text-text-primary sm:text-base">
                {stat.value}
                <span className="text-[9px] font-normal text-emerald-600">{stat.delta}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-1 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[10px] sm:text-[11px]">
            <thead>
              <tr className="border-b border-border/50 text-text-secondary">
                <th className="px-3 py-2 font-medium sm:px-4">Student</th>
                <th className="px-2 py-2 font-medium">Course</th>
                <th className="px-2 py-2 font-medium">Status</th>
                <th className="px-2 py-2 font-medium">Payment</th>
                <th className="px-3 py-2 font-medium sm:px-4">Updated</th>
              </tr>
            </thead>
            <tbody>
              {ENROLLMENT_ROWS.map((row) => (
                <tr key={row.name} className="border-b border-border/30 last:border-0">
                  <td className="px-3 py-2.5 font-medium text-text-primary sm:px-4">{row.name}</td>
                  <td className="px-2 py-2.5 text-text-secondary">{row.course}</td>
                  <td className="px-2 py-2.5">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2 py-0.5 text-[9px] font-medium sm:text-[10px]',
                        row.statusTone
                      )}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-text-secondary">{row.payment}</td>
                  <td className="px-3 py-2.5 tabular-nums text-text-tertiary sm:px-4">{row.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border/40 px-3 py-2 text-[9px] text-text-tertiary sm:px-4 sm:text-[10px]">
          <span>Showing 3 of 24 enrollments</span>
          <span className="text-text-secondary">Synced · Messenger + Telegram</span>
        </div>
      </div>
    </WindowChrome>
  );
}

export function MessengerInboxMock({ className }: { className?: string }) {
  return (
    <WindowChrome title="Light Computer — Messenger Inbox" className={cn('shadow-none ring-0', className)}>
      <div className="flex min-h-[280px] bg-surface sm:min-h-[300px]">
        <aside className="hidden w-[34%] min-w-[7.5rem] shrink-0 border-r border-border/50 bg-surface-secondary/30 sm:block">
          <div className="border-b border-border/40 px-3 py-2 text-[10px] font-medium text-text-primary">
            Inbox
          </div>
          {[
            { name: 'Daw Hnin', preview: 'အခန်းသွင်းရင် ဘယ်လို…', active: true, unread: true },
            { name: 'Ko Mg', preview: 'Course fee သိချင်ပါတယ်', active: false, unread: false },
            { name: 'Ma Yati', preview: 'စာရင်းသွင်းချိန်?', active: false, unread: false },
          ].map((thread) => (
            <div
              key={thread.name}
              className={cn(
                'border-b border-border/30 px-3 py-2.5',
                thread.active ? 'bg-brand-blue-light/60' : 'hover:bg-surface-secondary/80'
              )}
            >
              <div className="flex items-start justify-between gap-1">
                <p className="truncate text-[10px] font-medium text-text-primary">{thread.name}</p>
                {thread.unread ? (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                ) : null}
              </div>
              <p className="mt-0.5 truncate text-[9px] text-text-secondary">{thread.preview}</p>
            </div>
          ))}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-border/50 px-3 py-2 sm:px-4">
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-text-primary">Daw Hnin</p>
              <p className="text-[9px] text-emerald-600">Active now · AI + human handoff</p>
            </div>
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#1877F2]" aria-hidden />
          </div>

          <div className="flex-1 space-y-2.5 overflow-hidden px-3 py-3 sm:px-4">
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-2xl rounded-br-md bg-[#0084FF] px-2.5 py-1.5 text-[10px] leading-snug text-white sm:text-[11px]">
                အခန်းသွင်းရင် ဘယ်လို လုပ်ရမလဲ?
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface-secondary">
                <Bot className="h-3.5 w-3.5 text-brand-blue" />
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-bl-md bg-[#f0f2f5] px-2.5 py-1.5 text-[10px] leading-snug text-text-primary sm:text-[11px]">
                မင်္ဂလာပါ! Enrollment အဆင့်တွေကို Myanmar နဲ့ English နှစ်မျိုးလုံး ရှင်းပြပေးနိုင်ပါတယ်။
                ဖုန်းနံပါတ် ထားပေးပါ၊ advisor က ဆက်သွယ်ပါမယ်။
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pl-9">
              {['Course fees', 'Schedule', 'Book call'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-border bg-surface px-2 py-0.5 text-[9px] text-text-secondary"
                >
                  {chip}
                </span>
              ))}
            </div>
            <p className="text-center text-[9px] text-text-tertiary">Seen · 6:42 PM</p>
          </div>

          <div className="flex items-center gap-2 border-t border-border/50 px-3 py-2 sm:px-4">
            <Paperclip className="h-3.5 w-3.5 text-text-tertiary" />
            <div className="min-w-0 flex-1 rounded-full border border-border bg-surface-secondary/50 px-3 py-1.5 text-[10px] text-text-tertiary">
              Reply in Myanmar or English…
            </div>
            <Smile className="h-3.5 w-3.5 text-text-tertiary" />
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

const WORKFLOW_STEPS = [
  { label: 'Facebook Lead Ad', detail: '24 today', icon: MessageCircle, tone: 'text-[#1877F2]' },
  { label: 'Google Sheet', detail: 'Row 142', icon: FileSpreadsheet, tone: 'text-emerald-600' },
  { label: 'Telegram alert', detail: '#sales', icon: Send, tone: 'text-[#229ED9]' },
  { label: 'CRM record', detail: 'Create', icon: Database, tone: 'text-brand-blue' },
] as const;

export function WorkflowPipelineMock({ className }: { className?: string }) {
  return (
    <WindowChrome title="n8n — Lead pipeline (live)" className={cn('shadow-none ring-0', className)}>
      <div className="space-y-4 bg-[#1e1e1e] p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-white/60">
          <span className="text-white/85">Workflow: Facebook → Sheet → Telegram → CRM</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Executing
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-1.5">
          {WORKFLOW_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="relative">
                <div className="h-full rounded-lg border border-white/10 bg-[#2d2d2d] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <Icon className={cn('h-3.5 w-3.5 shrink-0', step.tone)} />
                    <CheckCircle2 className="h-3 w-3 text-emerald-400/90" />
                  </div>
                  <p className="text-[10px] font-medium leading-tight text-white/90">{step.label}</p>
                  <p className="mt-1 text-[9px] text-white/50">{step.detail}</p>
                </div>
                {index < WORKFLOW_STEPS.length - 1 ? (
                  <span
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-white/30 sm:hidden"
                    aria-hidden
                  >
                    ↓
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <WorkflowRunLog />
      </div>
    </WindowChrome>
  );
}

function WorkflowRunLog() {
  return (
    <div className="rounded-md border border-white/10 bg-black/30 px-2.5 py-2 font-mono text-[9px] leading-relaxed text-emerald-300/90">
      <p>[18:04:12] Lead deduped · source=facebook</p>
      <p className="text-white/45">[18:04:13] Sheet append · tab=Leads Nov</p>
      <p className="text-white/45">[18:04:13] Telegram sent · chat @sales_mm</p>
    </div>
  );
}

const FIELD_TASKS = [
  { label: 'Site visit — Hlaing campus', done: true },
  { label: 'Upload enrollment photos', done: true },
  { label: 'Confirm payment with finance', done: false },
] as const;

export function FieldCheckInPhoneMock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[min(100%,15rem)] rounded-[2rem] border-[6px] border-[#1c1c1e] bg-[#1c1c1e] p-1 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] sm:max-w-[16.5rem]',
        className
      )}
    >
      <div className="overflow-hidden rounded-[1.4rem] bg-surface">
        <div className="relative bg-surface px-3 pb-1 pt-2">
          <div className="absolute left-1/2 top-1.5 h-4 w-16 -translate-x-1/2 rounded-full bg-[#1c1c1e]" aria-hidden />
          <div className="flex items-center justify-between text-[9px] font-medium text-text-primary">
            <span>6:48</span>
            <div className="flex items-center gap-1 text-text-secondary">
              <Wifi className="h-3 w-3" />
              <span>100%</span>
            </div>
          </div>
        </div>

        <div className="border-b border-border/50 px-3 pb-2 pt-1">
          <p className="text-[11px] font-semibold text-text-primary">Field Check-in</p>
          <p className="flex items-center gap-1 text-[9px] text-text-secondary">
            <MapPin className="h-3 w-3 shrink-0 text-brand-blue" />
            Hlaing Township · Yangon
          </p>
        </div>

        <div className="space-y-3 px-3 py-3">
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <div>
                <p className="text-[10px] font-semibold text-emerald-800">Checked in</p>
                <p className="text-[9px] text-emerald-700/80">Synced · 6:47 PM</p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[9px] font-medium uppercase tracking-wide text-text-secondary">
              Today&apos;s tasks
            </p>
            <ul className="space-y-1.5">
              {FIELD_TASKS.map((task) => (
                <li
                  key={task.label}
                  className="flex items-start gap-2 rounded-lg border border-border/60 bg-surface-secondary/40 px-2 py-1.5"
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border',
                      task.done
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-border bg-surface'
                    )}
                  >
                    {task.done ? <Check className="h-2 w-2" /> : <Circle className="h-2 w-2 text-border" />}
                  </span>
                  <span
                    className={cn(
                      'text-[9px] leading-snug',
                      task.done ? 'text-text-secondary line-through' : 'text-text-primary'
                    )}
                  >
                    {task.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-surface-secondary/30 px-2 py-1.5 text-[9px]">
            <span className="flex items-center gap-1 text-text-secondary">
              <Clock className="h-3 w-3" />
              Offline queue
            </span>
            <span className="font-medium text-text-primary">0 pending</span>
          </div>
        </div>

        <div className="flex justify-around border-t border-border/40 px-2 py-2 text-[8px] text-text-tertiary">
          <span className="font-medium text-brand-blue">Check-in</span>
          <span>Tasks</span>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}