'use client';

import { Check, LoaderCircle, TriangleAlert } from 'lucide-react';
import { type FormEvent, type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { KineticButton } from '../ui/KineticButton';

type Status =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent' }
  | { state: 'mailto' }
  | { state: 'error'; message: string };

type Field = 'name' | 'email' | 'phone' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;

const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_PATTERN.test(value) && digits >= 7 && digits <= 15;
}

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = 'Please add your name.';
  if (!values.email) errors.email = 'Please add an email address so I can reply.';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'That email address does not look valid.';
  if (!values.phone) errors.phone = 'Please add a mobile number.';
  else if (!isValidPhone(values.phone))
    errors.phone = 'That phone number does not look valid. Include a country code if outside India.';
  if (!values.subject) errors.subject = 'Please add a short subject.';
  return errors;
}

const inputClasses =
  'block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink-subtle/80 transition-colors duration-200 focus:outline-none aria-[invalid=true]:border-danger';

function FieldShell({
  id,
  label,
  optional = false,
  error,
  children,
  className,
}: {
  id: Field;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-mono text-xs text-ink-subtle">
        {label}
        {optional ? <span className="ml-1.5 opacity-75">(optional)</span> : null}
      </label>
      <div className="field-line-wrap">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      subject: String(data.get('subject') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    // Honeypot: bots fill the hidden field; humans never see it.
    if (data.get('_gotcha')) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as Field[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    if (!endpoint) {
      const signature = `— ${values.name}\n${values.email}\n${values.phone}`;
      const body = values.message ? `${values.message}\n\n${signature}` : signature;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'mailto' });
      return;
    }

    setStatus({ state: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // _subject and _replyto are Formspree fields: inbox subject line and the address "Reply" goes to.
        body: JSON.stringify({ ...values, _subject: `Portfolio: ${values.subject}`, _replyto: values.email }),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      form.reset();
      setStatus({ state: 'sent' });
    } catch {
      setStatus({
        state: 'error',
        message: `Sending failed. Email me directly at ${email} instead.`,
      });
    }
  }

  const fieldProps = (id: Field) => ({
    id,
    name: id,
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    onChange: () => errors[id] && setErrors((prev) => ({ ...prev, [id]: undefined })),
  });

  const submitting = status.state === 'submitting';

  return (
    <form
      onSubmit={handleSubmit}
      action={endpoint}
      method="POST"
      noValidate
      aria-labelledby="contact-heading"
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <FieldShell id="name" label="Name" error={errors.name}>
        <input {...fieldProps('name')} type="text" autoComplete="name" placeholder="Your name" className={inputClasses} />
      </FieldShell>
      <FieldShell id="email" label="Email" error={errors.email}>
        <input
          {...fieldProps('email')}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          className={inputClasses}
        />
      </FieldShell>
      <FieldShell id="phone" label="Mobile number" error={errors.phone}>
        <input
          {...fieldProps('phone')}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+91 98765 43210"
          className={inputClasses}
        />
      </FieldShell>
      <FieldShell id="subject" label="Subject" error={errors.subject}>
        <input
          {...fieldProps('subject')}
          type="text"
          placeholder="Role, freelance project, or collaboration"
          className={inputClasses}
        />
      </FieldShell>
      <FieldShell id="message" label="Message" optional error={errors.message} className="sm:col-span-2">
        <textarea
          {...fieldProps('message')}
          rows={4}
          placeholder="Share a short overview of the role, project scope, or timeline."
          className={cn(inputClasses, 'resize-y')}
        />
      </FieldShell>

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="text-sm text-ink-muted sm:order-1">
          {status.state === 'sent' ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-positive">
              <Check className="size-4" aria-hidden="true" /> Sent. I’ll reply soon.
            </span>
          ) : status.state === 'mailto' ? (
            <>Draft opened in your email app. If it did not open, write directly to {email}.</>
          ) : status.state === 'error' ? (
            <span className="inline-flex items-start gap-1.5 text-danger">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {status.message}
            </span>
          ) : endpoint ? null : (
            <>Opens your email app with a pre-filled draft to {email}.</>
          )}
        </p>

        <KineticButton
          type="submit"
          disabled={submitting}
          label={submitting ? 'Sending' : endpoint ? 'Send message' : 'Open email draft'}
          variant="primary"
          size="lg"
          icon={submitting ? 'none' : 'right'}
          leadingIcon={submitting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : undefined}
          className="sm:order-2 sm:shrink-0"
        />
      </div>
    </form>
  );
}
