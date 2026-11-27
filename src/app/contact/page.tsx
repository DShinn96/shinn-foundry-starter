import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { pageCopy } from "@/lib/pages";
import { formatTime } from "@/lib/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ui/ContactForm";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { BookingEmbed } from "@/components/ui/BookingEmbed";

export const metadata = buildMetadata({
  title: pageCopy("contact").title,
  description: pageCopy("contact").description,
  path: "/contact",
});

export default function ContactPage() {
  const copy = pageCopy("contact");
  const { address } = siteConfig;
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path: "/contact" }]} />
      <Container className="grid gap-12 py-16 lg:grid-cols-[3fr_2fr]">
        <div>
          <ContactForm />
          <BookingEmbed />
        </div>
        <aside className="space-y-6">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 text-brand" aria-hidden />
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex min-h-11 items-center font-semibold">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 text-brand" aria-hidden />
              <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-11 items-center">{siteConfig.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 text-brand" aria-hidden />
              <span>
                {address.street}, {address.city}, {address.region} {address.postalCode}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 text-brand" aria-hidden />
              <ul className="w-full space-y-1 text-sm">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between">
                    <span>{h.day}</span>
                    <span>{"opens" in h && h.opens ? `${formatTime(h.opens)} to ${formatTime(h.closes)}` : "Closed"}</span>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <MapEmbed />
          <p className="text-sm text-ink/70">Serving {siteConfig.serviceAreas.join(", ")}.</p>
        </aside>
      </Container>
    </>
  );
}
