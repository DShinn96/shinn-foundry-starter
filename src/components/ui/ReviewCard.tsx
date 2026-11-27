import type { Review } from "@/site.config";
import { Stars } from "./Stars";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-surface p-6">
      <Stars rating={review.rating} />
      <blockquote className="mt-4 flex-1 text-ink/80">&ldquo;{review.text}&rdquo;</blockquote>
      <figcaption className="mt-5 text-sm font-semibold">
        {review.name}
        {review.location && <span className="font-normal text-ink/70"> &middot; {review.location}</span>}
      </figcaption>
    </figure>
  );
}
