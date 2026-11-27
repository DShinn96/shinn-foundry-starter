import { siteConfig } from "@/site.config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="bg-brand text-brand-contrast">
      <Container className="flex flex-col items-start justify-between gap-6 py-14 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Ready to get started?</h2>
          <p className="mt-2 opacity-90">
            Proudly serving {siteConfig.serviceAreas.slice(0, -1).join(", ")} and {siteConfig.serviceAreas.at(-1)}.
          </p>
        </div>
        <div className="grid w-full shrink-0 gap-3 sm:w-auto sm:grid-cols-[auto_auto]">
          <Button href={siteConfig.cta.href} variant="light">
            {siteConfig.cta.label}
          </Button>
          <Button href={`tel:${siteConfig.phoneHref}`} variant="light">
            Call {siteConfig.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}
