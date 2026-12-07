"use client";

import { useActionState } from "react";
import { sendContact } from "@/app/contact/actions";
import type { ContactState } from "@/lib/contact-schema";

const initial: ContactState = { status: "idle" };

const inputBase =
  "mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-base focus:outline-2 aria-[invalid=true]:border-red-500";

/** "light" for pale sections, "dark" for forms that sit on a dark band. */
const tones = {
  light: {
    input: `${inputBase} border-ink/20 bg-surface text-ink focus:border-brand focus:outline-brand/30`,
    label: "text-sm font-medium",
    error: "mt-1 text-sm text-red-700",
    button: "bg-brand text-brand-contrast",
  },
  dark: {
    input: `${inputBase} border-white/20 bg-black/40 text-white [color-scheme:dark] focus:border-accent focus:outline-accent/40`,
    label: "text-sm font-medium text-white/85",
    error: "mt-1 text-sm text-red-300",
    button: "bg-accent text-ink",
  },
} as const;

type Tone = keyof typeof tones;

export type ContactFormProps = {
  tone?: Tone;
  submitLabel?: string;
  /** Label for the message box, for example "Tell us about your project". */
  messageLabel?: string;
};

/**
 * Lead form. Client island over a plain server action, so it works without JavaScript.
 * Budget and urgency selects appear when site.config.ts lists options for them.
 */
type ClientProps = ContactFormProps & {
  services: string[];
  budgetOptions: string[];
  budgetLabel?: string;
  urgencyOptions: string[];
  sourceOptions: string[];
};

/** Client half of the lead form. It gets only the fields it shows, never the whole site config. */
export function ContactFormClient({
  tone = "light",
  submitLabel = "Send message",
  messageLabel = "How can we help?",
  services,
  budgetOptions,
  budgetLabel = "Budget range",
  urgencyOptions,
  sourceOptions,
}: ClientProps) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const err = state.fieldErrors ?? {};
  // Refill after an error. React 19 resets uncontrolled fields to these defaults once the action finishes.
  // Selects also get a key from their value: React only applies a select default on mount, so the key remounts it.
  const v = state.values ?? {};
  const t = tones[tone];

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-green-600/30 bg-green-50 p-6 text-green-900">
        <p className="text-lg font-semibold">{state.demo ? "Demo submission received" : "Message sent"}</p>
        <p className="mt-1">{state.message}</p>
      </div>
    );
  }

  const describedBy = (field: keyof typeof err) => (err[field] ? `${field}-error` : undefined);

  return (
    <form action={action} noValidate className="space-y-5">
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={err.name} t={t}>
          <input id="name" name="name" defaultValue={v.name} autoComplete="name" required aria-invalid={!!err.name} aria-describedby={describedBy("name")} className={t.input} />
        </Field>
        <Field id="email" label="Email" error={err.email} t={t}>
          <input id="email" name="email" defaultValue={v.email} type="email" autoComplete="email" required aria-invalid={!!err.email} aria-describedby={describedBy("email")} className={t.input} />
        </Field>
        <Field id="phone" label="Phone (optional)" error={err.phone} t={t}>
          <input id="phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" className={t.input} />
        </Field>
        <Field id="service" label="Service" error={err.service} t={t}>
          <select key={`service-${v.service ?? ""}`} id="service" name="service" className={t.input} defaultValue={v.service ?? ""}>
            <option value="">Choose one</option>
            {services.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="Other">Something else</option>
          </select>
        </Field>
        {urgencyOptions.length > 0 && (
          <Field id="urgency" label="How soon do you need us?" error={err.urgency} t={t}>
            <select key={`urgency-${v.urgency ?? ""}`} id="urgency" name="urgency" className={t.input} defaultValue={v.urgency ?? ""}>
              <option value="">Choose one</option>
              {urgencyOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        )}
        {budgetOptions.length > 0 && (
          <Field id="budget" label={budgetLabel} error={err.budget} t={t}>
            <select key={`budget-${v.budget ?? ""}`} id="budget" name="budget" className={t.input} defaultValue={v.budget ?? ""}>
              <option value="">Choose one</option>
              {budgetOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        )}
        {sourceOptions.length > 0 && (
          <Field id="source" label="How did you hear about us? (optional)" error={err.source} t={t}>
            <select key={`source-${v.source ?? ""}`} id="source" name="source" className={t.input} defaultValue={v.source ?? ""}>
              <option value="">Choose one</option>
              {sourceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
        )}
      </div>
      <Field id="message" label={messageLabel} error={err.message} t={t}>
        <textarea id="message" name="message" defaultValue={v.message} rows={5} required aria-invalid={!!err.message} aria-describedby={describedBy("message")} className={t.input} />
      </Field>
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={`inline-flex min-h-11 w-full items-center justify-center rounded-lg px-6 font-semibold transition hover:opacity-90 disabled:opacity-60 sm:w-auto ${t.button}`}
      >
        {pending ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
  t,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  t: (typeof tones)[Tone];
}) {
  return (
    <div>
      <label htmlFor={id} className={t.label}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={t.error}>
          {error}
        </p>
      )}
    </div>
  );
}
