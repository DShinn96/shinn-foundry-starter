"use client";

import { useActionState, useState } from "react";
import { Clock, ChevronRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { sendContact } from "@/app/contact/actions";
import type { ContactState } from "@/lib/contact-schema";

const initial: ContactState = { status: "idle" };
const STEPS = ["Choose a service", "Pick a time", "Your details"] as const;

/**
 * Three step booking wizard: service, time, then contact details.
 * It sends a booking request through the same server action as the contact form,
 * so the business confirms by text or email. For live calendar sync, set
 * booking.provider to calendly, square, or vagaro in site.config.ts instead.
 */
export type WizardService = { slug: string; name: string; duration?: string; startingAt?: string };

export function BookingWizardClient({ title = "Request an appointment", services, slots }: { title?: string; services: WizardService[]; slots: string[] }) {
  // "Book another" remounts the wizard with a new key. That is the only clean way
  // to clear useActionState, which otherwise keeps showing the last success.
  const [round, setRound] = useState(0);
  return <Wizard key={round} title={title} services={services} slots={slots} onReset={() => setRound((r) => r + 1)} />;
}

function Wizard({ title, services, slots, onReset }: { title: string; services: WizardService[]; slots: string[]; onReset: () => void }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [time, setTime] = useState("");
  const [state, action, pending] = useActionState(sendContact, initial);
  const err = state.fieldErrors ?? {};
  // Refill after an error. React 19 resets uncontrolled fields to these defaults once the action finishes.
  const v = state.values ?? {};

  return (
    <div className="grid overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-xl md:grid-cols-3">
      {/* Progress panel */}
      <div className="bg-ink p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">Online booking</p>
        <h2 className="mt-1 text-xl font-bold">{title}</h2>
        <ol className="mt-8 space-y-4">
          {STEPS.map((label, i) => {
            const active = state.status === "success" || step >= i;
            return (
              <li key={label} className="flex items-center gap-3" aria-current={step === i ? "step" : undefined}>
                <span
                  className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${
                    active ? "bg-accent text-ink" : "bg-white/10 text-white/50"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`text-sm font-medium ${step === i ? "text-white" : "text-white/60"}`}>{label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step panel */}
      <div className="min-h-[380px] p-6 sm:p-8 md:col-span-2" aria-live="polite">
        {state.status === "success" ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto size-12 text-green-600" aria-hidden />
            <h3 className="mt-4 text-xl font-bold">{state.demo ? "Demo request received" : "Request sent"}</h3>
            <p className="mx-auto mt-2 max-w-sm text-ink/75">
              {service} &middot; {time}. {state.message}
            </p>
            <button type="button" onClick={onReset} className="mt-6 rounded-lg bg-muted px-4 py-2 text-sm font-semibold">
              Book another
            </button>
          </div>
        ) : step === 0 ? (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink/70">Choose a service</h3>
            {services.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => {
                  setService(s.name);
                  setStep(1);
                }}
                className="group flex w-full items-center justify-between rounded-xl border border-ink/15 p-4 text-left transition hover:border-accent hover:bg-accent/5"
              >
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  {s.duration && (
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-ink/70">
                      <Clock className="size-3" aria-hidden /> {s.duration}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-2 text-sm font-semibold">
                  {s.startingAt}
                  <ChevronRight className="size-4 text-ink/40 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </button>
            ))}
          </div>
        ) : step === 1 ? (
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink/70">Pick a time for {service}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setTime(slot);
                    setStep(2);
                  }}
                  className="rounded-xl border border-ink/15 p-4 text-center font-semibold transition hover:border-accent hover:bg-accent/5"
                >
                  {slot}
                </button>
              ))}
            </div>
            <BackButton onClick={() => setStep(0)} />
          </div>
        ) : (
          <form action={action} noValidate className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-ink/70">Your details</h3>
            <p className="rounded-lg bg-muted p-3 text-sm">
              <strong>{service}</strong> &middot; {time}
            </p>
            <input type="hidden" name="service" value={service} />
            <input type="hidden" name="preferredTime" value={time} />
            {state.status === "error" && state.message && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
                {state.message}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <WizardField id="bw-name" name="name" label="Name" autoComplete="name" defaultValue={v.name} error={err.name} />
              <WizardField id="bw-phone" name="phone" label="Phone (optional)" type="tel" autoComplete="tel" defaultValue={v.phone} error={err.phone} />
            </div>
            <WizardField id="bw-email" name="email" label="Email" type="email" autoComplete="email" defaultValue={v.email} error={err.email} />
            <div className="hidden" aria-hidden="true">
              <input name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand px-6 font-semibold text-brand-contrast transition hover:opacity-90 disabled:opacity-60"
            >
              {pending ? "Sending..." : "Request this appointment"}
            </button>
            <BackButton onClick={() => setStep(1)} />
          </form>
        )}
      </div>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink/70 hover:text-ink">
      <ArrowLeft className="size-4" aria-hidden /> Back
    </button>
  );
}

function WizardField({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  defaultValue,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-1.5 block w-full rounded-lg border border-ink/20 bg-surface px-3.5 py-2.5 focus:border-brand focus:outline-2 focus:outline-brand/30 aria-[invalid=true]:border-red-500"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
