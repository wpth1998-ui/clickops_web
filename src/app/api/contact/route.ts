import {
  CONTACT_TO_EMAIL,
  formatContactEmailHtml,
  formatContactEmailText,
  formatVisitorConfirmationHtml,
  formatVisitorConfirmationText,
  shouldSendVisitorConfirmation,
  validateContactPayload,
} from '@/lib/contact';
import { bookConsultationSlot } from '@/lib/consultation-store';
import { StoreError } from '@/lib/supabase-admin';
import { storeErrorResponse } from '@/lib/store-http';
import {
  getClientIp,
  pickTurnstileToken,
  verifyTurnstileToken,
} from '@/lib/turnstile';
import { Resend } from 'resend';
import { jsonNoStore } from '@/lib/admin-guard';

function getResendClient() {
  const key = process.env.RESEND_API_KEY?.trim();
  return key ? new Resend(key) : null;
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return jsonNoStore({ error: 'Invalid JSON' }, 400);
  }

  const parsed = validateContactPayload(json);
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.message }, 400);
  }

  const turnstile = await verifyTurnstileToken(
    pickTurnstileToken(json),
    getClientIp(request)
  );
  if (!turnstile.ok) {
    return jsonNoStore({ error: turnstile.message }, 400);
  }

  const resend = getResendClient();
  if (!resend) {
    console.error('[contact] RESEND_API_KEY is not set');
    return jsonNoStore(
      {
        error:
          'Contact form is not configured yet. Please set RESEND_API_KEY on the server.',
      },
      503
    );
  }

  const { data } = parsed;
  let createdAt: string;
  try {
    const booked = await bookConsultationSlot(data);
    createdAt = booked.createdAt;
  } catch (err) {
    if (err instanceof StoreError) {
      console.error('[contact] booking failed', err.code);
    }
    return storeErrorResponse(err, 'public');
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_TO_EMAIL;
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'ClickOps Website <onboarding@resend.dev>';
  const received = new Date(createdAt);
  const subject = `ClickOps consultation — ${data.name}${data.company ? ` (${data.company})` : ''}`;

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject,
      text: formatContactEmailText(data, received),
      html: formatContactEmailHtml(data, received),
    });
    if (error) {
      console.error('[contact] owner notification failed', error.name);
    }
  } catch (err) {
    console.error('[contact] owner notification threw', err instanceof Error ? err.name : 'error');
  }

  let confirmationEmail: 'sent' | 'skipped' | 'failed' = 'skipped';
  if (shouldSendVisitorConfirmation()) {
    try {
      const confirmation = await resend.emails.send({
        from,
        to: [data.email],
        replyTo: to,
        subject: 'Your ClickOps consultation is reserved',
        text: formatVisitorConfirmationText(data),
        html: formatVisitorConfirmationHtml(data),
      });
      if (confirmation.error) {
        console.error('[contact] visitor confirmation failed', confirmation.error.name);
        confirmationEmail = 'failed';
      } else {
        confirmationEmail = 'sent';
      }
    } catch (err) {
      console.error('[contact] visitor confirmation threw', err instanceof Error ? err.name : 'error');
      confirmationEmail = 'failed';
    }
  }

  return jsonNoStore({ ok: true, confirmationEmail });
}
