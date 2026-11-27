import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/env";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/home/CtaBand";

type Props = { params: Promise<{ slug: string }> };

const getService = (slug: string) => siteConfig.services.find((s) => s.slug === slug);

// Every service page is prerendered at build time from the config.
export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name} in ${siteConfig.address.city}`,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image.src,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.summary,
    provider: { "@id": `${siteUrl()}/#business` },
    areaServed: siteConfig.serviceAreas,
  };

  return (
    <>
      <PageHeader
        title={service.name}
        intro={service.summary}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[3fr_2fr]">
        <div>
          {service.description.map((p) => (
            <p key={p} className="mb-5 text-lg leading-8 text-ink/80">
              {p}
            </p>
          ))}
          <h2 className="mt-10 text-2xl font-bold">What is included</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={siteConfig.cta.href}>{siteConfig.cta.label}</Button>
            <Button href={`tel:${siteConfig.phoneHref}`} variant="secondary">
              Call {siteConfig.phone}
            </Button>
          </div>
        </div>
        <aside>
          <SiteImage image={service.image} sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-2xl" />
          {service.startingAt && (
            <p className="mt-5 rounded-xl bg-muted p-5 text-lg">
              Starting at <strong>{service.startingAt}</strong>
            </p>
          )}
        </aside>
      </Container>
      <JsonLd data={schema} />
      <CtaBand />
    </>
  );
}
