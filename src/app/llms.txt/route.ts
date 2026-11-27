import { siteConfig } from "@/site.config";
import { siteUrl } from "@/lib/env";
import { getAreas, areasEnabled } from "@/lib/areas";
import { formatTime } from "@/lib/schema";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain text summary of the business for AI assistants and AI search
 * (ChatGPT, Claude, Perplexity, Gemini). Built from site.config.ts, so it always matches
 * the site. See https://llmstxt.org for the format.
 */
export function GET() {
  const c = siteConfig;
  const url = siteUrl();
  const a = c.address;
  const hours = c.hours
    .map((h) => `- ${h.day}: ${h.opens && h.closes ? `${formatTime(h.opens)} to ${formatTime(h.closes)}` : "Closed"}`)
    .join("\n");
  const services = c.services.map((s) => `- [${s.name}](${url}/services/${s.slug}): ${s.summary}${s.startingAt ? ` From ${s.startingAt}.` : ""}`).join("\n");
  const areas = areasEnabled()
    ? getAreas().map((ar) => `- [${ar.name}](${url}/areas/${ar.slug})`).join("\n")
    : c.serviceAreas.map((ar) => `- ${ar}`).join("\n");
  const faqs = c.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");

  const body = `# ${c.name}

> ${c.description}

## Contact

- Phone: ${c.phone}
- Email: ${c.email}
- Address: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}
- Website: ${url}

## Hours

${hours}

## Services

${services}

## Areas served

${areas}

## Key pages

- [Home](${url}/)
- [Services](${url}/services)
- [About](${url}/about)
- [Contact](${url}/contact)

## Frequently asked questions

${faqs}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
