/**
 * site.config.ts
 *
 * Every business detail for the site lives here. Change this file and the
 * whole site updates: header, footer, pages, metadata, LocalBusiness schema,
 * sitemap, contact form routing, and theme colors.
 *
 * The shape is defined in src/lib/config-types.ts, so your editor autocompletes
 * every field and the build fails if one is misspelled.
 *
 * Copy rule for buyer facing text: no dashes or hyphenated words.
 */
import type { SiteConfigShape } from "@/lib/config-types";

export type { SiteImageRef, Service, Review, DayHours, BookingProvider, Plan, Project } from "@/lib/config-types";

export const siteConfig: SiteConfigShape = {
  /** Business identity */
  name: "Cedar Point Services",
  legalName: "Cedar Point Services LLC",
  tagline: "Reliable local service, done right the first time.",
  description:
    "Cedar Point Services is a locally owned team serving Springfield and nearby towns with honest quotes, clean work, and a written guarantee.",
  /** Schema.org type. Examples: RoofingContractor, HVACBusiness, DaySpa, HairSalon, Plumber, LocalBusiness */
  schemaType: "LocalBusiness",
  foundedYear: 2012,
  priceRange: "$$",

  /** Contact */
  phone: "(555) 010 0199",
  /** E.164 format for tel: links and schema. */
  phoneHref: "+15550100199",
  email: "hello@example.com",
  address: {
    street: "100 Main Street",
    city: "Springfield",
    region: "TN",
    postalCode: "37000",
    country: "US",
  },
  /** Used for the map embed and schema geo. */
  geo: { lat: 36.5298, lng: -87.3595 },
  /** Towns or neighborhoods you serve. Shown on Home, Contact, and in schema. */
  serviceAreas: ["Springfield", "Oak Grove", "Riverside", "Fairview", "Hillcrest"],
  areaPages: {
    /** Service area pages (a page per town) are in the full Shinn Foundry kits: shinnfoundry.com */
    enabled: false,
    titleLabel: "Local services",
    intro:
      "{name} serves homes and businesses in {area} with the same fast quotes, upfront pricing, and written guarantee we are known for across the region.",
  },
  analytics: { provider: "none" },

  hours: [
    { day: "Monday", opens: "08:00", closes: "17:00" },
    { day: "Tuesday", opens: "08:00", closes: "17:00" },
    { day: "Wednesday", opens: "08:00", closes: "17:00" },
    { day: "Thursday", opens: "08:00", closes: "17:00" },
    { day: "Friday", opens: "08:00", closes: "17:00" },
    { day: "Saturday", opens: "09:00", closes: "14:00" },
    { day: "Sunday" },
  ],

  socials: {
    // Paste full profile links. Empty values stay out of schema and hide the Google reviews button.
    facebook: "",
    instagram: "",
    google: "",
  },
  legalUpdated: "2026-11-26",

  /** Theme. These become CSS variables in layout.tsx, so a skin can recolor the whole site here. */
  theme: {
    brand: "#1d4ed8",
    brandContrast: "#ffffff",
    accent: "#f59e0b",
    ink: "#0f172a",
    surface: "#ffffff",
    muted: "#f1f5f9",
  },

  /** Booking embed slot. Set provider and url to show a scheduler on the Contact page. */
  booking: {
    provider: "none",
    url: "",
    label: "Book online",
  },

  /** Primary call to action used in the header and hero. */
  cta: { label: "Get a free quote", href: "/contact" },

  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    heading: "Local home services in Springfield, TN",
    headline: "Quality work for homes and businesses in Springfield",
    subhead:
      "Fast quotes, clear pricing, and a crew that shows up on time. We treat every job like it is our own property.",
    image: {
      src: "/images/hero.jpg",
      alt: "Crew member finishing a project outside a brick home",
      width: 1600,
      height: 1067,
    },
  },

  stats: [
    { value: "12+", label: "Years in business" },
    { value: "1,800", label: "Jobs completed" },
    { value: "4.9", label: "Average Google rating" },
    { value: "24 hr", label: "Quote turnaround" },
  ],

  services: [
    {
      slug: "inspections",
      name: "Inspections",
      summary: "A full walkthrough with photos and a written report you can keep.",
      description: [
        "Every project starts with a careful inspection. We document what we find with photos and explain it in plain language.",
        "You get a written report with clear options and prices, so you can decide what makes sense for your budget.",
      ],
      includes: ["Photo documentation", "Written report within 24 hours", "Clear repair options", "No pressure quote"],
      startingAt: "Free",
      image: { src: "/images/service-1.jpg", alt: "Technician reviewing an inspection checklist", width: 1200, height: 800 },
    },
    {
      slug: "repairs",
      name: "Repairs",
      summary: "Targeted fixes that solve the problem without upselling a full replacement.",
      description: [
        "Most problems do not need a full replacement. We fix what is broken and tell you honestly how much life is left.",
        "All repair work is backed by our written workmanship guarantee.",
      ],
      includes: ["Same week scheduling", "Quality materials", "Cleanup included", "Workmanship guarantee"],
      startingAt: "$188.99",
      image: { src: "/images/service-2.jpg", alt: "Close up of a completed repair", width: 1200, height: 800 },
    },
    {
      slug: "installations",
      name: "Installations",
      summary: "Complete installs with manufacturer warranties and a clean jobsite every day.",
      description: [
        "When it is time for something new, we walk you through options at every price point and install it right.",
        "We pull permits where required and register your manufacturer warranty for you.",
      ],
      includes: ["Options at every budget", "Permits handled", "Manufacturer warranty registration", "Daily cleanup"],
      startingAt: "Custom quote",
      image: { src: "/images/service-3.jpg", alt: "New installation on a modern home", width: 1200, height: 800 },
    },
    {
      slug: "maintenance",
      name: "Maintenance plans",
      summary: "Seasonal checkups that catch small issues before they become expensive.",
      description: [
        "A maintenance plan keeps everything running and protects your warranty.",
        "Members get priority scheduling and a discount on any repair work.",
      ],
      includes: ["Two visits per year", "Priority scheduling", "Member repair discount", "Visit reports by email"],
      startingAt: "$14.99/mo",
      image: { src: "/images/service-4.jpg", alt: "Technician performing seasonal maintenance", width: 1200, height: 800 },
    },
  ],

  // SAMPLE REVIEWS: written for the demo, not from real customers.
  // Replace every one with real reviews (with permission) before this site goes live.
  // Publishing made up reviews on a real business's site breaks FTC rules.
  reviews: [
    {
      name: "Maria G.",
      location: "Oak Grove",
      rating: 5,
      text: "They came out the same day, explained everything, and the price matched the quote exactly. Easy to recommend.",
      date: "2026-09-14",
    },
    {
      name: "James T.",
      location: "Springfield",
      rating: 5,
      text: "Professional from the first call to the final walkthrough. The crew cleaned up better than they found it.",
      date: "2026-08-02",
    },
    {
      name: "Alicia R.",
      location: "Riverside",
      rating: 5,
      text: "Honest advice. They told me a repair would do the job when another company pushed a full replacement.",
      date: "2026-07-21",
    },
  ],

  about: {
    headline: "A local team that stands behind its work",
    body: [
      "Cedar Point Services started with one truck and a simple promise: show up on time, do the job right, and charge a fair price.",
      "Today our crew serves families and businesses across the area, and that promise has not changed. Every job comes with a written guarantee.",
    ],
    values: [
      { title: "On time", text: "We confirm every appointment and text you when we are on the way." },
      { title: "Upfront pricing", text: "You approve the price before work starts. No surprises on the invoice." },
      { title: "Guaranteed", text: "Our workmanship guarantee is in writing on every job." },
    ],
    image: { src: "/images/about.jpg", alt: "The Cedar Point Services team in front of a work truck", width: 1200, height: 800 },
  },

  gallery: [
    { src: "/images/gallery-1.jpg", alt: "Finished project, front view", width: 1200, height: 800 },
    { src: "/images/gallery-2.jpg", alt: "Detail of finished work", width: 1200, height: 800 },
    { src: "/images/gallery-3.jpg", alt: "Before and after comparison", width: 1200, height: 800 },
    { src: "/images/gallery-4.jpg", alt: "Crew working on site", width: 1200, height: 800 },
    { src: "/images/gallery-5.jpg", alt: "Completed commercial project", width: 1200, height: 800 },
    { src: "/images/gallery-6.jpg", alt: "Clean jobsite at the end of the day", width: 1200, height: 800 },
  ],

  faqs: [
    { q: "Do you offer free quotes?", a: "Yes. Quotes are free and usually delivered within 24 hours." },
    { q: "Are you licensed and insured?", a: "Yes. We carry full liability coverage and all required state licenses." },
    { q: "What areas do you serve?", a: "Springfield and the surrounding towns listed on this page." },
  ],
};

export type SiteConfig = SiteConfigShape;
