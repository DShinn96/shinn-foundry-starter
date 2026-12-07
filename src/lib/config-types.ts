/**
 * The shape of site.config.ts. Every kit's config follows this type, so editors get
 * autocomplete and a typo in a field name fails the build instead of shipping.
 *
 * Optional sections (plans, process, beforeAfter, callout, projects) render only when present.
 */

export type SiteImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string[];
  includes: string[];
  /** Optional starting price shown on cards. Leave out to hide. */
  startingAt?: string;
  /** Optional length of the appointment, for booking based businesses. */
  duration?: string;
  image: SiteImageRef;
};

export type Review = {
  name: string;
  /** Town the reviewer lives in. Area pages show reviews from their own town first. */
  location?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO date, used in schema. */
  date: string;
};

export type DayHours = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  /** 24 hour "HH:MM". Leave both out for closed. */
  opens?: string;
  closes?: string;
};

/** "wizard" shows the built in three step booking wizard; the others embed a provider page. */
export type BookingProvider = "none" | "wizard" | "calendly" | "square" | "vagaro" | "custom";

export type Plan = {
  name: string;
  price: string;
  /** For example "per month" or "per visit". */
  period?: string;
  description?: string;
  features: string[];
  /** Draws a highlighted border and a "Most popular" label. */
  highlighted?: boolean;
  ctaLabel?: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  summary: string;
  /** Paragraphs for the case study page. */
  story: string[];
  facts: { label: string; value: string }[];
  before: SiteImageRef;
  after: SiteImageRef;
  gallery?: SiteImageRef[];
};

export type SiteConfigShape = {
  /** Business identity */
  name: string;
  legalName: string;
  /** Other spellings of your name people use (for example "Ridgeline Roofing"). Goes in schema so search engines connect them. */
  alternateNames?: string[];
  /** Path to a square logo in public/, used in schema. Defaults to the generated app icon. */
  logo?: string;
  tagline: string;
  /** Home page meta description and schema description. Keep it 70 to 160 characters so search results show all of it. */
  description: string;
  /** Schema.org type: RoofingContractor, HVACBusiness, DaySpa, MedicalSpa, GeneralContractor, Plumber, LocalBusiness... */
  schemaType: string;
  foundedYear: number;
  priceRange: string;

  /** Contact */
  phone: string;
  /** E.164 format for tel: links and schema. */
  phoneHref: string;
  /** Optional separate line for emergencies, shown in kits with an emergency bar. */
  emergencyPhone?: string;
  emergencyPhoneHref?: string;
  email: string;
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  geo: { lat: number; lng: number };

  /** Towns you serve. Each one gets its own page at /areas/<town> when areaPages.enabled is true. */
  serviceAreas: string[];
  areaPages?: {
    enabled: boolean;
    /** What you do, as people search for it, for area page titles: "Roofing contractor" becomes "Roofing contractor in Oak Grove". */
    titleLabel?: string;
    /** Default intro for every area page. {area} and {name} are filled in. */
    intro: string;
    /** Write a unique intro for your most important towns. Unique copy ranks better than templates. */
    overrides?: Record<string, string>;
  };

  hours: DayHours[];
  /**
   * Full profile URLs only, for example https://www.facebook.com/yourbusiness.
   * Leave a value empty ("") until you have the real link: empty ones are left out of
   * your schema, and the Reviews page button only shows once google is set.
   */
  socials: Record<string, string>;
  /** Date your privacy policy and terms were last reviewed, shown on those pages. ISO format, for example "2026-11-26". */
  legalUpdated?: string;

  /** Theme colors become CSS variables, so changing them recolors the whole site. */
  theme: {
    brand: string;
    brandContrast: string;
    accent: string;
    ink: string;
    surface: string;
    muted: string;
  };

  booking: {
    provider: BookingProvider;
    /** Embed URL for calendly, square, vagaro, or custom. */
    url: string;
    label: string;
    /** Time slots offered by the built in wizard. */
    slots?: string[];
  };

  /** Privacy friendly analytics. Nothing loads unless a provider is set. */
  analytics?: {
    provider: "none" | "vercel" | "plausible";
    /** Your domain as registered in Plausible, for example "example.com". */
    plausibleDomain?: string;
  };

  /** Extra fields on the contact form. Leave out to hide. */
  form?: {
    budgetOptions?: string[];
    /** Label for the budget select, for example "Property size". Defaults to "Budget range". */
    budgetLabel?: string;
    urgencyOptions?: string[];
    /**
     * Choices for "How did you hear about us?". Leave out for the defaults (which include AI assistants),
     * or pass an empty array to hide the field.
     */
    sourceOptions?: string[];
  };

  cta: { label: string; href: string };
  nav: { label: string; href: string }[];

  hero: {
    /** The page's H1: what you do and where, for local search. For example "Roofing contractor in Springfield, TN". */
    heading: string;
    /** The big visual headline under it. A promise or a slogan. */
    headline: string;
    subhead: string;
    image: SiteImageRef;
  };
  stats: { value: string; label: string }[];
  /** Checklist of promises, used by kits with a "why us" section. */
  promises?: string[];

  services: Service[];
  reviews: Review[];

  about: {
    headline: string;
    body: string[];
    values: { title: string; text: string }[];
    image: SiteImageRef;
  };

  gallery: SiteImageRef[];
  faqs: { q: string; a: string }[];

  /** "How it works" steps. */
  process?: { eyebrow?: string; title: string; intro?: string; steps: { title: string; text: string }[] };
  /** Pricing cards: memberships, maintenance plans, packages. */
  plans?: { eyebrow?: string; title: string; intro?: string; note?: string; items: Plan[] };
  /** Before and after sliders. */
  beforeAfter?: { eyebrow?: string; title: string; intro?: string; items: { before: SiteImageRef; after: SiteImageRef; caption: string }[] };
  /** A highlighted band, for example financing or a seasonal offer. */
  callout?: { title: string; text: string; ctaLabel: string; ctaHref: string };
  /** Case study pages at /projects/<slug>. */
  projects?: Project[];

  /**
   * Title and intro for each inner page. Anything left out uses a sensible default,
   * so set only what should read differently for your business (for example "Treatments" for "Services").
   */
  pages?: Partial<Record<PageKey, { title?: string; intro?: string; description?: string }>>;
};

export type PageKey = "services" | "about" | "gallery" | "reviews" | "contact" | "blog" | "areas" | "privacy" | "terms";
