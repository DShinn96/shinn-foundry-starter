import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "./MobileNav";

/** Server component. Only the mobile menu toggle ships JavaScript. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-surface/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 min-w-0 items-center text-base font-bold tracking-tight sm:text-lg lg:shrink-0">
          <span className="truncate">{siteConfig.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 whitespace-nowrap text-sm font-medium xl:gap-6">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-ink/80 transition hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap text-sm font-semibold sm:inline-flex lg:hidden xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </a>
          {/* Wrapper controls visibility: Button's own inline-flex would override a hidden class. */}
          <div className="hidden sm:block">
            <Button href={siteConfig.cta.href}>{siteConfig.cta.label}</Button>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
