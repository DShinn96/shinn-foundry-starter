"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

type NavProps = {
  nav: { label: string; href: string }[];
  phone: string;
  phoneHref: string;
  cta: { label: string; href: string };
};

/** Client island: the only interactive piece of the header. Gets only what it shows. */
export function MobileNavClient({ nav, phone, phoneHref, cta }: NavProps) {
  const pathname = usePathname();
  // Remember which page the menu was opened on. Navigating changes the pathname,
  // so the menu closes itself with no effect and no extra render.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Same page anchor links (like /#plans) keep the pathname, so every link closes the menu on click too.
  const close = () => setOpenOn(null);

  return (
    <div
      className="lg:hidden"
      onKeyDown={(e) => {
        // Escape closes the menu and puts focus back on the toggle, as keyboard users expect.
        if (e.key === "Escape" && open) {
          close();
          toggleRef.current?.focus();
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-11 items-center justify-center rounded-lg border border-ink/15"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink/10 bg-surface shadow-lg">
          <ul className="flex flex-col px-5 py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="block py-3 text-base font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 border-t border-ink/10 pt-4">
              <a href={`tel:${phoneHref}`} onClick={close} className="inline-flex min-h-11 items-center gap-2 font-semibold">
                <Phone className="size-4" aria-hidden /> {phone}
              </a>
              <Link
                href={cta.href}
                onClick={close}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand px-5 font-semibold text-brand-contrast"
              >
                {cta.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
