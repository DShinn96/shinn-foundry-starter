import { Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";

export function Hero() {
  const { hero } = siteConfig;
  return (
    <section className="bg-muted">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
        <div>
          {/* The H1 says what you do and where, for local search. The big line below is the visual headline. */}
          <h1 className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">{hero.heading}</h1>
          <p className="text-4xl font-bold tracking-tight sm:text-5xl">{hero.headline}</p>
          <p className="mt-5 text-lg text-ink/75">{hero.subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={siteConfig.cta.href}>{siteConfig.cta.label}</Button>
            <Button href={`tel:${siteConfig.phoneHref}`} variant="secondary">
              <Phone className="size-4" aria-hidden /> Call {siteConfig.phone}
            </Button>
          </div>
        </div>
        {/* priority: this is the LCP element on mobile and desktop */}
        <SiteImage image={hero.image} priority className="aspect-[3/2] rounded-2xl" />
      </Container>
    </section>
  );
}
