"use server";

import { Resend } from "resend";
import { siteConfig } from "@/site.config";
import { headers } from "next/headers";
import { readEnv, isDemo } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, type ContactState, type ContactFields } from "@/lib/contact-schema";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

/**
 * Lead server action used by every form in the kit and by the booking wizard.
 * Validates on the server, drops honeypot spam silently, and sends the lead through Resend.
 * Works without client JavaScript.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot tripped: pretend success so bots learn nothing.
  if (formData.get("company")) return { status: "success", message: "Thanks! We will be in touch shortly." };

  const raw = Object.fromEntries(formData);
  // Text values only, minus the honeypot, so the form can refill itself after an error.
  const values: ContactState["values"] = {};
  for (const key of ["name", "email", "phone", "service", "budget", "urgency", "source", "preferredTime", "message"] as const) {
    const v = raw[key];
    if (typeof v === "string") values[key] = v;
  }

  const parsed = contactSchema.safeParse(raw);

  // Five sends per visitor every ten minutes. Real customers never notice; floods stop here.
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (parsed.success && !rateLimit(`contact:${ip}`).ok) {
    return {
      status: "error",
      message: `You've sent several messages in a short time. Please call ${siteConfig.phone} and we'll help right away.`,
      values,
    };
  }
  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactFields;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const { name, email, phone, service, budget, urgency, source, preferredTime, message } = parsed.data;
  const isBooking = Boolean(preferredTime);

  // Live demos show the real success state without sending email, so visitors can try every form.
  if (isDemo()) {
    return {
      status: "success",
      demo: true,
      message: isBooking
        ? "Demo mode: no appointment was booked. On your site, this request lands in your inbox and you confirm by text or email."
        : "Demo mode: nothing was sent. On your site, this lead lands in your inbox the moment it is submitted.",
    };
  }

  const apiKey = readEnv("RESEND_API_KEY");
  const to = readEnv("CONTACT_TO_EMAIL", siteConfig.email);
  const from = readEnv("CONTACT_FROM_EMAIL", "Website <onboarding@resend.dev>");

  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY is not set. Lead was not emailed:", { name, email });
    return {
      status: "error",
      message: `Our form is not connected yet. Please call ${siteConfig.phone} or email ${siteConfig.email}.`,
      values,
    };
  }

  // Only rows the visitor actually filled in.
  const rows = (
    [
      ["Name", name],
      ["Email", email],
      ["Phone", phone],
      ["Service", service],
      ["Preferred time", preferredTime],
      ["Urgency", urgency],
      [siteConfig.form?.budgetLabel ?? "Budget", budget],
      ["Heard about us", source],
    ] as [string, string | undefined][]
  ).filter((r): r is [string, string] => Boolean(r[1]));

  const subjectPrefix = isBooking ? "Booking request" : urgency && /emergency|urgent/i.test(urgency) ? "EMERGENCY lead" : "New lead";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `${subjectPrefix} from ${name}${service ? ` (${service})` : ""}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}${message ? `\n\n${message}` : ""}`,
      html: `<table>${rows
        .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`)
        .join("")}</table>${message ? `<p style="white-space:pre-wrap">${escape(message)}</p>` : ""}`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error", message: `Something went wrong. Please call ${siteConfig.phone}.`, values };
  }

  return {
    status: "success",
    message: isBooking
      ? "Request received! We will confirm your appointment by text or email shortly."
      : "Thanks! We got your message and will reply within one business day.",
  };
}
