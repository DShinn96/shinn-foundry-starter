import { siteConfig } from "@/site.config";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";

/** Native <details> keeps this accessible with zero client JavaScript. */
export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <Section eyebrow="FAQ" title="Common questions">
      <div className="max-w-3xl divide-y divide-ink/10 rounded-2xl border border-ink/10">
        {siteConfig.faqs.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold">
              {f.q}
              <span className="ml-4 text-brand transition group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 text-ink/75">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={schema} />
    </Section>
  );
}
