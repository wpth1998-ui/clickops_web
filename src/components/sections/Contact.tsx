'use client';

import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
  TurnstileField,
  isTurnstileConfigured,
} from '@/components/ui/TurnstileField';
import { ConsultationCalendar } from '@/components/ui/ConsultationCalendar';
import { parseConsultationSlotId } from '@/lib/consultation-slots';
import { CONTACT_EMAIL, MESSENGER_URL } from '@/data/site';

const turnstileEnabled = isTurnstileConfigured();

const serviceOptions = [
  'Business Automation',
  'Web Development',
  'App Development',
  'Not sure yet',
];

const budgetOptions = [
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  consultationSlot: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

function validateEmail(email: string) {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    consultationSlot: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmationNote, setConfirmationNote] = useState<string | null>(null);
  const [slotReload, setSlotReload] = useState(0);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileResetRef = useRef<(() => void) | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.budget) newErrors.budget = 'Please select a budget range';
    if (!formData.consultationSlot) {
      newErrors.consultationSlot = 'Please choose a consultation time';
    } else if (!parseConsultationSlotId(formData.consultationSlot)) {
      newErrors.consultationSlot = 'Please choose a valid consultation time';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (turnstileEnabled && !turnstileToken) {
      setSubmitError('Please complete the human verification check.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
        code?: string;
        confirmationEmail?: string;
      } | null;

      if (!res.ok) {
        if (res.status === 409 || payload?.code === 'slot_unavailable') {
          setSlotReload((current) => current + 1);
          handleChange('consultationSlot', '');
        }
        setSubmitError(
          payload?.error ??
            `Something went wrong. Please try again or email ${CONTACT_EMAIL} directly.`
        );
        setTurnstileToken(null);
        turnstileResetRef.current?.();
        return;
      }

      setConfirmationNote(
        payload?.confirmationEmail === 'failed'
          ? 'We could not send a confirmation email. Your time is still reserved.'
          : null
      );
      setIsSuccess(true);
      setTurnstileToken(null);
    } catch {
      setSubmitError(
        `Network error. Please check your connection or email ${CONTACT_EMAIL} directly.`
      );
      setTurnstileToken(null);
      turnstileResetRef.current?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section id="contact" className="fade-in border-t border-[#E3E6EE] bg-[#F7F8FA] py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="min-w-0">
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] text-[#26251E] sm:text-4xl">
              Book a consultation
            </h2>
            <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-[#3f3d36]">
              Tell us what you want to automate or build, and choose a 30-minute
              time. We reply within one business day. Times are shown in Myanmar Time.
            </p>

            <dl className="mt-10 space-y-6 text-sm">
              <div>
                <dt className="font-medium text-[#26251E]">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#2E4A73] underline-offset-4 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[#26251E]">Messenger</dt>
                <dd className="mt-1">
                  <a
                    href={MESSENGER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2E4A73] underline-offset-4 hover:underline"
                  >
                    Message on Messenger
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[#26251E]">Location</dt>
                <dd className="mt-1 text-[#3f3d36]">Yangon, Myanmar · Bangkok, Thailand</dd>
              </div>
            </dl>
          </div>

          {isSuccess ? (
            <div className="rounded-lg border border-[#E3E6EE] bg-white p-8 text-center sm:p-10">
              <div className="mb-4 flex justify-center">
                <CheckCircle className="h-8 w-8 text-[#2E4A73]" aria-hidden />
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#26251E]">
                Time reserved
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#3f3d36]">
                Thanks. We will reply to your email within one business day.
              </p>
              {confirmationNote ? (
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#3f3d36]">
                  {confirmationNote}
                </p>
              ) : null}
              <Button
                variant="secondary"
                size="sm"
                className="mt-6"
                onClick={() => {
                  setIsSuccess(false);
                  setSubmitError(null);
                  setConfirmationNote(null);
                  setTurnstileToken(null);
                  turnstileResetRef.current?.();
                  setFormData({
                    name: '',
                    email: '',
                    company: '',
                    phone: '',
                    service: '',
                    budget: '',
                    consultationSlot: '',
                    message: '',
                  });
                }}
              >
                Submit another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="min-w-0 space-y-5 rounded-lg border border-[#E3E6EE] bg-white p-5 sm:p-8"
            >
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <FormField label="Name" required error={errors.name}>
                  {(id) => (
                    <input
                      id={id}
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={inputClasses(errors.name)}
                    />
                  )}
                </FormField>
                <FormField label="Email" required error={errors.email}>
                  {(id) => (
                    <input
                      id={id}
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={inputClasses(errors.email)}
                    />
                  )}
                </FormField>
              </div>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <FormField label="Company" error={errors.company}>
                  {(id) => (
                    <input
                      id={id}
                      type="text"
                      name="company"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      className={inputClasses()}
                    />
                  )}
                </FormField>
                <FormField label="Phone" required error={errors.phone}>
                  {(id) => (
                    <input
                      id={id}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={inputClasses(errors.phone)}
                    />
                  )}
                </FormField>
              </div>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                <FormField label="Service" required error={errors.service}>
                  {(id) => (
                    <select
                      id={id}
                      name="service"
                      value={formData.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className={cn(inputClasses(errors.service), !formData.service && 'text-[#3f3d36]')}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                </FormField>
                <FormField label="Budget range" required error={errors.budget}>
                  {(id) => (
                    <select
                      id={id}
                      name="budget"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className={cn(inputClasses(errors.budget), !formData.budget && 'text-[#3f3d36]')}
                    >
                      <option value="">Select a budget</option>
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                </FormField>
              </div>

              <FormField label="Consultation time" required error={errors.consultationSlot}>
                {() => (
                  <ConsultationCalendar
                    value={formData.consultationSlot}
                    onChange={(slotId) => handleChange('consultationSlot', slotId)}
                    reloadToken={slotReload}
                  />
                )}
              </FormField>

              <FormField label="Message" required error={errors.message}>
                {(id) => (
                  <textarea
                    id={id}
                    name="message"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={4}
                    className={cn(inputClasses(errors.message), 'resize-y')}
                  />
                )}
              </FormField>

              {turnstileEnabled ? (
                <div className="w-full max-w-full overflow-x-auto">
                  <TurnstileField
                    resetRef={turnstileResetRef}
                    onToken={setTurnstileToken}
                    onExpire={() => setTurnstileToken(null)}
                    onError={() => {
                      setTurnstileToken(null);
                      setSubmitError(
                        'Human verification failed to load. Please refresh and try again.'
                      );
                    }}
                    className="mx-auto min-w-[300px] max-w-full sm:mx-0"
                  />
                </div>
              ) : null}

              {submitError ? (
                <p
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                  role="alert"
                >
                  {submitError}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full" loading={isSubmitting} disabled={isSubmitting}>
                Book a consultation
              </Button>
              <p className="text-center text-xs leading-relaxed text-[#3f3d36]">
                By submitting, you agree to be contacted about your inquiry.
              </p>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#26251E]">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </label>
      {children(id)}
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClasses(error?: string) {
  return cn(
    'w-full max-w-full rounded-md border bg-white px-3.5 py-2.5 text-base text-[#26251E] transition-colors sm:text-sm',
    'focus:border-[#2E4A73] focus:outline-none focus:ring-2 focus:ring-[#2E4A73]/20',
    error ? 'border-red-400' : 'border-[#D5DBE6] hover:border-[#2E4A73]/40'
  );
}
