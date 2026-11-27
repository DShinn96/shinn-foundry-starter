import { siteConfig } from "@/site.config";
import { BookingWizardClient } from "./BookingWizardClient";

/**
 * Three step booking wizard: service, time, then contact details. A server component that
 * passes the client wizard only the services and time slots, never the whole site config.
 * For live calendar sync, set booking.provider to calendly, square, or vagaro instead.
 */
export function BookingWizard({ title }: { title?: string }) {
  return (
    <BookingWizardClient
      title={title}
      services={siteConfig.services.map(({ slug, name, duration, startingAt }) => ({ slug, name, duration, startingAt }))}
      slots={siteConfig.booking.slots ?? ["Morning", "Midday", "Afternoon", "Evening"]}
    />
  );
}
