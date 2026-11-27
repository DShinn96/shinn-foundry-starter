"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";

/**
 * Click to load Google Map. Nothing from Google loads (no script, no cookies) until the
 * visitor asks for the map, which keeps the contact page fast. No API key needed.
 */
export function MapEmbedClient({ name, full }: { name: string; full: string }) {
  const [show, setShow] = useState(false);
  const q = encodeURIComponent(full);

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10">
      {show ? (
        <iframe
          title={`Map showing ${name}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full"
        />
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 bg-muted p-6 text-center">
          <MapPin className="size-8 text-brand" aria-hidden />
          <p className="text-sm text-ink/70">{full}</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="inline-flex min-h-11 items-center rounded-lg border border-ink/15 bg-surface px-5 font-semibold transition hover:border-ink/40"
          >
            Show map
          </button>
        </div>
      )}
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
        target="_blank"
        rel="noopener"
        className="flex min-h-11 items-center justify-center gap-2 border-t border-ink/10 bg-surface px-4 text-sm font-semibold hover:bg-muted"
      >
        <Navigation className="size-4" aria-hidden /> Get directions
        <span className="sr-only">(opens Google Maps in a new tab)</span>
      </a>
    </div>
  );
}
