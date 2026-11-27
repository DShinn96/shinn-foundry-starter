import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Container } from "@/components/ui/Container";
import { formatTime } from "@/lib/schema";
import { getAreas, areasEnabled } from "@/lib/areas";

const SOCIAL_LABELS: Record<string, string> = {
  google: "Google reviews",
  facebook: "Facebook",
  instagram: "Instagram",
  nextdoor: "Nextdoor",
  houzz: "Houzz",
  yelp: "Yelp",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export function Footer() {
  const year = new Date().getFullYear();
  const { address } = siteConfig;
  // Only profiles with a real link show, so an empty placeholder never ships.
  const socials = Object.entries(siteConfig.socials).filter(([, url]) => url);
  return (
    <footer className="bg-ink text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">{siteConfig.name}</p>
          <p className="mt-3 text-sm">{siteConfig.tagline}</p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-4 text-sm" aria-label="Find us online">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white">
                    {SOCIAL_LABELS[key] ?? key}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <address className="mt-3 space-y-1 text-sm not-italic">
            <p>{address.street}</p>
            <p>
              {address.city}, {address.region} {address.postalCode}
            </p>
            <p>
              <a href={`tel:${siteConfig.phoneHref}`} className="inline-flex min-h-11 items-center hover:text-white">
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-11 items-center hover:text-white">
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Hours</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day.slice(0, 3)}</span>
                <span>{"opens" in h && h.opens ? `${formatTime(h.opens)} to ${formatTime(h.closes)}` : "Closed"}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-1 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {siteConfig.legalName}. All rights reserved.{" "}
            <Link href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white">
              Privacy
            </Link>{" "}
            <Link href="/terms" className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-white">
              Terms
            </Link>
          </p>
          <p>
            Serving{" "}
            {areasEnabled()
              ? getAreas().map((a, i) => (
                  <span key={a.slug}>
                    {i > 0 && ", "}
                    <Link href={`/areas/${a.slug}`} className="underline underline-offset-2 hover:text-white">
                      {a.name}
                    </Link>
                  </span>
                ))
              : siteConfig.serviceAreas.join(", ")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
