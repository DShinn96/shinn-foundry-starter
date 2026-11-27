import { siteConfig } from "@/site.config";
import type { PageKey } from "@/lib/config-types";

const { name, phone } = siteConfig;
const city = siteConfig.address.city;

/**
 * Defaults for every inner page: the visible title and intro, plus the meta description
 * search engines show under the title. Override any of them in site.config.ts under pages.
 * Keep descriptions between about 70 and 160 characters.
 */
const DEFAULTS: Record<PageKey, { title: string; intro: string; description: string }> = {
  services: {
    title: "Services",
    intro: "What we do, what is included, and where pricing starts.",
    description: `Services from ${name} in ${city} and nearby areas. See what is included in each one and where pricing starts.`,
  },
  about: {
    title: "About us",
    intro: siteConfig.tagline,
    description: `Meet the team behind ${name} in ${city}. Learn who we are, how we work, and what you can count on from us.`,
  },
  gallery: {
    title: "Our work",
    intro: "A few recent projects.",
    description: `Photos of recent work by ${name} in ${city} and nearby areas. See the quality and detail we bring to every job.`,
  },
  reviews: {
    title: "Reviews",
    intro: "Real feedback from customers across the area.",
    description: `Read what customers in ${city} and nearby areas say about working with ${name}, in their own words.`,
  },
  contact: {
    title: "Contact us",
    intro: "Send us a message and we will get back to you within one business day.",
    description: `Contact ${name} in ${city}. Call ${phone} or send us a message and we will get back to you within one business day.`,
  },
  blog: {
    title: "Blog",
    intro: "Practical tips from our team.",
    description: `Practical tips and straight answers from the team at ${name} in ${city}, written to help you plan with confidence.`,
  },
  privacy: {
    title: "Privacy policy",
    intro: "What we collect when you use this website, why, and how to reach us about it.",
    description: `How ${name} handles the information you share through this website, written in plain language.`,
  },
  terms: {
    title: "Website terms",
    intro: "The ground rules for using this website.",
    description: `The terms for using the ${name} website: estimates, links, and how to contact us.`,
  },
  areas: {
    title: "Service areas",
    intro: `Proudly serving these communities from our ${city} base.`,
    description: `${name} serves ${siteConfig.serviceAreas.join(", ")}. Find your town to see how we work in your area.`,
  },
};

export function pageCopy(key: PageKey) {
  return { ...DEFAULTS[key], ...siteConfig.pages?.[key] };
}
