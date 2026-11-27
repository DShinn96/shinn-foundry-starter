import { Star } from "lucide-react";

export function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-accent" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4" fill={i < rating ? "currentColor" : "none"} aria-hidden />
      ))}
    </div>
  );
}
