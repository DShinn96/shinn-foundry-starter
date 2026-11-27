import { Container } from "./Container";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "plain" | "muted" | "brand";
  children: React.ReactNode;
  as?: "h1" | "h2";
};

const tones = {
  plain: "bg-surface",
  muted: "bg-muted",
  brand: "bg-brand text-brand-contrast",
};

export function Section({ id, eyebrow, title, intro, tone = "plain", children, as = "h2" }: Props) {
  const Heading = as;
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24`}>
      <Container>
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-2xl">
            {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider opacity-80">{eyebrow}</p>}
            {title && <Heading className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</Heading>}
            {intro && <p className="mt-4 text-lg opacity-80">{intro}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
