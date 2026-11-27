import { siteConfig } from "@/site.config";
import { Container } from "@/components/ui/Container";

export function Stats() {
  return (
    <section aria-label="At a glance" className="border-y border-ink/10 bg-surface">
      <Container className="grid grid-cols-2 gap-6 py-10 text-center lg:grid-cols-4">
        {siteConfig.stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl font-bold text-brand">{s.value}</p>
            <p className="mt-1 text-sm text-ink/70">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
