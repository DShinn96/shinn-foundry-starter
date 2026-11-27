import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/site.config";
import { SiteImage } from "./SiteImage";

/** headingAs: "h3" under a section heading (home), "h2" when the cards sit directly under the page h1. */
export function ServiceCard({ service, headingAs = "h3" }: { service: Service; headingAs?: "h2" | "h3" }) {
  const Heading = headingAs;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface transition hover:shadow-lg">
      <SiteImage image={service.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[3/2]" />
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-lg font-semibold">
          {/* The stretched link covers the whole card, so anywhere on it opens the service. */}
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.name}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-sm text-ink/70">{service.summary}</p>
        <div className="mt-4 flex items-center justify-between text-sm font-semibold">
          {service.startingAt ? <span className="text-ink/80">From {service.startingAt}</span> : <span />}
          <span className="inline-flex items-center gap-1 text-brand">
            Learn more <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}
