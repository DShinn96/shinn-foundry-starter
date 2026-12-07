import { siteConfig } from "@/site.config";
import { DEFAULT_SOURCE_OPTIONS } from "@/lib/contact-schema";
import { ContactFormClient, type ContactFormProps } from "./ContactFormClient";

/**
 * Lead form. A server component that reads site.config.ts and hands the client form only the
 * service names and select options it needs, so the browser never downloads the whole config.
 * Budget and urgency selects appear when site.config.ts lists options for them.
 * "How did you hear about us?" shows by default; set form.sourceOptions to [] to hide it.
 */
export function ContactForm(props: ContactFormProps) {
  return (
    <ContactFormClient
      {...props}
      services={siteConfig.services.map((s) => s.name)}
      budgetOptions={siteConfig.form?.budgetOptions ?? []}
      budgetLabel={siteConfig.form?.budgetLabel}
      urgencyOptions={siteConfig.form?.urgencyOptions ?? []}
      sourceOptions={siteConfig.form?.sourceOptions ?? DEFAULT_SOURCE_OPTIONS}
    />
  );
}
