import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

/**
 * One schema for every lead: the contact form, the quote forms in each kit,
 * and the booking wizard. Booking requests carry preferredTime and may skip the message.
 */
export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(100, "Please shorten your name."),
    email: z.email("Please enter a valid email.").max(254, "Please check your email."),
    phone: optionalText(30),
    service: optionalText(100),
    budget: optionalText(60),
    urgency: optionalText(60),
    /** "How did you hear about us?" Shows owners which channels send leads, including AI assistants that analytics files as direct. */
    source: optionalText(80),
    preferredTime: optionalText(60),
    message: optionalText(4000),
    /** Honeypot. Real people never fill this in. */
    company: z.string().max(0).optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (!data.preferredTime && (!data.message || data.message.length < 10)) {
      ctx.addIssue({ code: "custom", path: ["message"], message: "Tell us a little more about the job." });
    }
  });

/** Default answers for "How did you hear about us?". AI assistants are listed because those visits usually show as direct in analytics. */
export const DEFAULT_SOURCE_OPTIONS = [
  "Google search",
  "Google Maps",
  "ChatGPT or another AI assistant",
  "Facebook or Instagram",
  "A friend or neighbor",
  "Saw our truck or sign",
  "Other",
];

export type ContactFields = "name" | "email" | "phone" | "service" | "budget" | "urgency" | "source" | "preferredTime" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactFields, string>>;
  /** What the visitor typed, sent back on errors so React 19's automatic form reset does not wipe their input. */
  values?: Partial<Record<ContactFields, string>>;
  /** True when the success came from demo mode, so the UI never claims a real send. */
  demo?: boolean;
};
