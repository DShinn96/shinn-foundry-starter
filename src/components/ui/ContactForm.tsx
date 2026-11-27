import { siteConfig } from "@/site.config";
import { ContactFormClient, type ContactFormProps } from "./ContactFormClient";

/**
 * Lead form. A server component that reads site.config.ts and hands the client form only the
 * service names and select options it needs, so the browser never downloads the whole config.
 * Budget and urgency selects appear when site.config.ts lists options for them.
 */
export function ContactForm(props: ContactFormProps) {
  return (
    <ContactFormClient
      {...props}
      services={siteConfig.services.map((s) => s.name)}
      budgetOptions={siteConfig.form?.budgetOptions ?? []}
      budgetLabel={siteConfig.form?.budgetLabel}
      urgencyOptions={siteConfig.form?.urgencyOptions ?? []}
    />
  );
}
