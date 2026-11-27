import { siteConfig } from "@/site.config";
import { Section } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function ServicesGrid({ limit }: { limit?: number }) {
  const services = limit ? siteConfig.services.slice(0, limit) : siteConfig.services;
  return (
    <Section eyebrow="What we do" title="Services" intro="Clear options, honest pricing, and work we guarantee in writing.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </Section>
  );
}
