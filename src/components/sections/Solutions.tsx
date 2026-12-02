'use client';

import { useState } from 'react';
import { Building2, Check, GraduationCap, Store } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

const solutions = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    line: 'Lead capture, inquiry follow-up, and property listings.',
    icon: Building2,
    outcomes: [
      'Enquiries from a listing get a reply with the property info.',
      'Each lead keeps a name, interest, and budget range.',
      'A viewing can be booked without a second copy of the thread.',
    ],
  },
  {
    id: 'school',
    title: 'School',
    line: 'Enrolment, parent communication, and admin automation.',
    icon: GraduationCap,
    outcomes: [
      'Course questions get an answer from the school’s own information.',
      'Enrolment is a form, not a chain of messages.',
      'Payment status stays on one list: paid, or still owed.',
    ],
  },
  {
    id: 'shop',
    title: 'Shop',
    line: 'Orders, customer questions, and inventory.',
    icon: Store,
    outcomes: [
      'An order message is checked against what is in stock.',
      'The order becomes a card the team can see.',
      'A follow-up goes out without someone rewriting it.',
    ],
  },
] as const;

export function Solutions() {
  const [active, setActive] = useState(0);
  const current = solutions[active];

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    const next = (active + delta + solutions.length) % solutions.length;
    setActive(next);
    document.getElementById(`solution-tab-${solutions[next].id}`)?.focus();
  };

  return (
    <section id="solutions" className="section-y bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="type-eyebrow">Solutions</p>
            <h2 className="type-section mt-3">Built around your business</h2>
            <div
              role="tablist"
              aria-orientation="vertical"
              className="mt-8 flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
              onKeyDown={onKeyDown}
            >
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                const selected = index === active;
                return (
                  <button
                    key={solution.id}
                    id={`solution-tab-${solution.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`solution-panel-${solution.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    className={`min-w-[12rem] rounded-lg border px-3 py-3 text-left transition-colors duration-200 lg:min-w-0 lg:border-y-0 lg:border-r-0 lg:pl-4 ${
                      selected
                        ? 'border-brand-blue bg-surface-secondary text-text-primary lg:border-l-2'
                        : 'border-transparent text-text-tertiary hover:text-text-primary'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                      <span className="text-sm font-semibold">{solution.title}</span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-text-secondary">{solution.line}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              id={`solution-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`solution-tab-${current.id}`}
              className="surface-s1 overflow-hidden p-4 sm:p-6"
            >
              <div className="rounded-xl bg-surface-secondary p-4" aria-hidden="true">
                <p className="type-mono mb-3">Illustrative</p>
                {current.id === 'real-estate' ? <EstateMock /> : current.id === 'school' ? <SchoolMock /> : <ShopMock />}
              </div>
              <ul className="mt-5 space-y-2">
                {current.outcomes.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-text-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" strokeWidth={1.5} aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <Button href="#contact" className="mt-6">
                Talk about your business
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function EstateMock() {
  const cols = [
    ['New', 'Listing enquiry'],
    ['Contacted', 'Property info sent'],
    ['Viewing', 'Saturday, 10:00'],
  ];
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {cols.map(([title, card]) => (
        <div key={title}>
          <p className="text-[11px] font-semibold text-text-primary">{title}</p>
          <p className="mt-2 rounded-md border border-[rgba(20,33,61,0.08)] bg-white px-2 py-2 text-[11px] text-text-secondary">
            {card}
          </p>
        </div>
      ))}
    </div>
  );
}

function SchoolMock() {
  const rows = [
    ['Student A', 'Paid'],
    ['Student B', 'Owes'],
    ['Student C', 'Paid'],
  ];
  return (
    <div className="overflow-hidden rounded-md border border-[rgba(20,33,61,0.08)] bg-white">
      {rows.map(([name, status]) => (
        <div key={name} className="flex items-center justify-between border-b border-[rgba(20,33,61,0.06)] px-3 py-2 last:border-0">
          <span className="text-xs text-text-primary">{name}</span>
          <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-[10px] font-medium text-text-primary">{status}</span>
        </div>
      ))}
    </div>
  );
}

function ShopMock() {
  const rows = [
    ['Order 104', 'In stock'],
    ['Order 105', 'Follow-up'],
    ['Order 106', 'Packed'],
  ];
  return (
    <ul className="space-y-2">
      {rows.map(([name, status]) => (
        <li key={name} className="flex items-center justify-between rounded-md border border-[rgba(20,33,61,0.08)] bg-white px-3 py-2">
          <span className="text-xs text-text-primary">{name}</span>
          <span className="text-[10px] font-medium text-brand-blue">{status}</span>
        </li>
      ))}
    </ul>
  );
}
