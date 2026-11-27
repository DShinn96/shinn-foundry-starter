import Link from "next/link";
import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { pageCopy } from "@/lib/pages";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = buildMetadata({
  title: pageCopy("terms").title,
  description: pageCopy("terms").description,
  path: "/terms",
});

/** Plain language website terms. Have them reviewed for your state and business before launch. */
export default function TermsPage() {
  const copy = pageCopy("terms");
  const c = siteConfig;
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path: "/terms" }]} />
      <Container className="max-w-3xl py-16">
        <div className="prose-kit">
          {c.legalUpdated && <p>Last updated {new Date(c.legalUpdated + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.</p>}
          <h2>Using this website</h2>
          <p>This website tells you about {c.name} and our services. You&apos;re welcome to use it to learn about us and to get in touch.</p>
          <h2>Prices and estimates</h2>
          <p>
            Prices on this website are starting points so you know what to expect. Your actual price is confirmed with you before any work or service
            begins.
          </p>
          <h2>Accuracy</h2>
          <p>We keep this website current, but details like hours and services can change. If something matters to your decision, call us to confirm.</p>
          <h2>Links to other websites</h2>
          <p>Some links go to other websites, like maps or review sites. We don&apos;t control those sites and aren&apos;t responsible for them.</p>
          <h2>Our content</h2>
          <p>The text, photos, and design on this website belong to {c.legalName} or are used with permission. Please don&apos;t copy them without asking.</p>
          <h2>Privacy</h2>
          <p>
            How we handle what you send us is covered in our <Link href="/privacy">privacy policy</Link>.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${c.email}`}>{c.email}</a> or <a href={`tel:${c.phoneHref}`}>{c.phone}</a>.
          </p>
        </div>
      </Container>
    </>
  );
}
