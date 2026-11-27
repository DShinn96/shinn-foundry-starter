import { siteConfig } from "@/site.config";
import { BookingWizard } from "./BookingWizard";

/**
 * Booking slot. Set booking.provider in site.config.ts:
 *   "wizard"   the built in three step request wizard (no third party account needed)
 *   "calendly" | "square" | "vagaro" | "custom"   embeds booking.url in an iframe for live calendar sync
 *   "none"     renders nothing
 */
export function BookingEmbed() {
  const { booking } = siteConfig;
  if (booking.provider === "none") return null;
  if (booking.provider === "wizard") {
    return (
      <section aria-label={booking.label} className="mt-12">
        <BookingWizard title={booking.label} />
      </section>
    );
  }
  if (!booking.url) return null;
  return (
    <section aria-labelledby="booking-title" className="mt-12">
      <h2 id="booking-title" className="text-2xl font-bold">
        {booking.label}
      </h2>
      <iframe title={booking.label} src={booking.url} loading="lazy" className="mt-5 h-[720px] w-full rounded-2xl border border-ink/10" />
    </section>
  );
}
