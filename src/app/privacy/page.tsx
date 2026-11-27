import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { pageCopy } from "@/lib/pages";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = buildMetadata({
  title: pageCopy("privacy").title,
  description: pageCopy("privacy").description,
  path: "/privacy",
});

const BOOKING_NAMES: Record<string, string> = { calendly: "Calendly", square: "Square", vagaro: "Vagaro", custom: "our booking provider" };

/**
 * Plain language privacy policy, written from site.config.ts so it matches what the site
 * actually does. Have it reviewed for your state and business before launch.
 */
export default function PrivacyPage() {
  const copy = pageCopy("privacy");
  const c = siteConfig;
  const analytics = c.analytics?.provider ?? "none";
  const booking = c.booking.provider;
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path: "/privacy" }]} />
      <Container className="max-w-3xl py-16">
        <div className="prose-kit">
          {c.legalUpdated && <p>Last updated {new Date(c.legalUpdated + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.</p>}
          <h2>What we collect</h2>
          <p>
            When you send a message{booking === "wizard" ? " or request an appointment" : ""} through this website, we receive what you type in: your name,
            email, phone number if you add it, and your message. We use it only to answer you and to provide the service you asked about.
          </p>
          <p>The message is delivered to our inbox by email. We don&apos;t sell or share it with anyone else.</p>
          <h2>Cookies and tracking</h2>
          {analytics === "none" && <p>This website doesn&apos;t use advertising trackers or analytics cookies.</p>}
          {analytics === "vercel" && (
            <p>We use Vercel Web Analytics to count visits. It doesn&apos;t use cookies and doesn&apos;t identify you personally.</p>
          )}
          {analytics === "plausible" && (
            <p>We use Plausible Analytics to count visits. It doesn&apos;t use cookies and doesn&apos;t identify you personally.</p>
          )}
          <p>
            The map on our contact page comes from Google Maps and only loads if you choose to show it. Once it loads, Google&apos;s own privacy policy applies to it.
          </p>
          {booking !== "none" && booking !== "wizard" && (
            <p>Online booking is handled by {BOOKING_NAMES[booking] ?? "our booking provider"}, which has its own privacy policy for the details you enter there.</p>
          )}
          <h2>How long we keep it</h2>
          <p>We keep messages as long as we need them to serve you and keep normal business records, then delete them.</p>
          <h2>Your choices</h2>
          <p>
            You can ask us what we have about you, ask us to correct it, or ask us to delete it. Email{" "}
            <a href={`mailto:${c.email}`}>{c.email}</a> or call <a href={`tel:${c.phoneHref}`}>{c.phone}</a>.
          </p>
          <h2>Who we are</h2>
          <p>
            {c.legalName}, {c.address.street}, {c.address.city}, {c.address.region} {c.address.postalCode}.
          </p>
        </div>
      </Container>
    </>
  );
}
