import Link from "next/link";
import { Container } from "./Container";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

type Crumb = { name: string; path: string };

export function PageHeader({ title, intro, crumbs }: { title: string; intro?: string; crumbs: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="bg-muted">
      <Container className="py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-2 text-sm text-ink/70">
          <ol className="flex flex-wrap gap-2">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? (
                  <>
                    <Link href={c.path} className="inline-flex min-h-11 items-center hover:text-ink">
                      {c.name}
                    </Link>
                    <span aria-hidden>/</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-ink/75">{intro}</p>}
      </Container>
      <JsonLd data={breadcrumbSchema(all)} />
    </section>
  );
}
