import { siteConfig } from "@/site.config";
import { siteUrl } from "@/lib/env";

/**
 * LocalBusiness JSON-LD built entirely from site.config.ts.
 *
 * Reviews are shown on the page but deliberately left out of this schema: Google does not allow
 * a business to mark up reviews of itself on its own site (self serving reviews), so they would
 * never earn stars and can be flagged. Your Google Business Profile is where review stars come from.
 */
export function localBusinessSchema() {
  const url = siteUrl();
  const c = siteConfig;
  const sameAs = Object.values(c.socials).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": c.schemaType,
    "@id": `${url}/#business`,
    name: c.name,
    legalName: c.legalName,
    ...(c.alternateNames?.length ? { alternateName: c.alternateNames } : {}),
    description: c.description,
    url,
    telephone: c.phoneHref,
    email: c.email,
    priceRange: c.priceRange,
    foundingDate: String(c.foundedYear),
    image: `${url}${c.hero.image.src}`,
    logo: `${url}${c.logo ?? "/apple-icon"}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.address.street,
      addressLocality: c.address.city,
      addressRegion: c.address.region,
      postalCode: c.address.postalCode,
      addressCountry: c.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
    areaServed: c.serviceAreas.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: c.hours
      .filter((h) => "opens" in h && h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: "opens" in h ? h.opens : undefined,
        closes: "closes" in h ? h.closes : undefined,
      })),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: c.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: `${url}/services/${s.slug}` },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

/** Formats "08:00" as "8:00 AM". */
export function formatTime(t?: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}
