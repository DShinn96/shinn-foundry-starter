import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { pageCopy } from "@/lib/pages";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata = buildMetadata({
  title: pageCopy("services").title,
  description: pageCopy("services").description,
  path: "/services",
});

export default function ServicesPage() {
  const copy = pageCopy("services");
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path: "/services" }]} />
      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((s) => (
            <ServiceCard key={s.slug} service={s} headingAs="h2" />
          ))}
        </div>
      </Container>
      <CtaBand />
    </>
  );
}
