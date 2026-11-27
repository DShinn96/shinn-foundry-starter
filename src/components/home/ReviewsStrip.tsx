import { siteConfig } from "@/site.config";
import { Section } from "@/components/ui/Section";
import { ReviewCard } from "@/components/ui/ReviewCard";

export function ReviewsStrip() {
  return (
    <Section tone="muted" eyebrow="Reviews" title="What neighbors are saying">
      <div className="grid gap-6 md:grid-cols-3">
        {siteConfig.reviews.slice(0, 3).map((r) => (
          <ReviewCard key={r.name} review={r} />
        ))}
      </div>
    </Section>
  );
}
