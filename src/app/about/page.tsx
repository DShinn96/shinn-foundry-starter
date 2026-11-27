import { siteConfig } from "@/site.config";
import { buildMetadata } from "@/lib/seo";
import { pageCopy } from "@/lib/pages";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { Stats } from "@/components/home/Stats";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata = buildMetadata({
  title: pageCopy("about").title,
  description: pageCopy("about").description,
  path: "/about",
});

export default function AboutPage() {
  const copy = pageCopy("about");
  const { about } = siteConfig;
  return (
    <>
      <PageHeader title={copy.title} intro={copy.intro} crumbs={[{ name: copy.title, path: "/about" }]} />
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{about.headline}</h2>
          {about.body.map((p) => (
            <p key={p} className="mt-5 text-lg leading-8 text-ink/80">
              {p}
            </p>
          ))}
        </div>
        <SiteImage image={about.image} className="rounded-2xl" />
      </Container>
      <Stats />
      <Container className="grid gap-6 py-16 md:grid-cols-3">
        {about.values.map((v) => (
          <div key={v.title} className="rounded-2xl border border-ink/10 p-6">
            <h3 className="text-lg font-semibold">{v.title}</h3>
            <p className="mt-2 text-ink/75">{v.text}</p>
          </div>
        ))}
      </Container>
      <CtaBand />
    </>
  );
}
