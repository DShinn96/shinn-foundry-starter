import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary: "bg-brand text-brand-contrast hover:opacity-90",
  secondary: "border border-ink/15 bg-surface text-ink hover:border-ink/40",
  light: "bg-white text-ink hover:bg-white/90",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (external) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
