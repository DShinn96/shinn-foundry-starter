import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ReviewsStrip } from "@/components/home/ReviewsStrip";
import { Faq } from "@/components/home/Faq";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata = buildMetadata({ path: "/" });

/**
 * Home is assembled from sections in src/components/home.
 * A vertical skin swaps or reorders these (for example a booking wizard for wellness,
 * an emergency bar for roofing) without touching the rest of the core.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesGrid />
      <ReviewsStrip />
      <Faq />
      <CtaBand />
    </>
  );
}
