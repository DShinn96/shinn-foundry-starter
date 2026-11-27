import { isDemo, readEnv } from "@/lib/env";

/**
 * Optional banner for demo and staging deployments, so visitors know what they're looking at.
 * Shows only when NEXT_PUBLIC_DEMO_MODE=true and DEMO_BANNER_TEXT is set. Optional link:
 * DEMO_BANNER_URL and DEMO_BANNER_LINK_LABEL. Your live site never shows it.
 */
export function DemoBanner() {
  const text = readEnv("DEMO_BANNER_TEXT");
  if (!isDemo() || !text) return null;
  const url = readEnv("DEMO_BANNER_URL");
  const label = readEnv("DEMO_BANNER_LINK_LABEL", "Learn more");
  return (
    <aside aria-label="Demo notice" className="bg-black px-4 py-1 text-center text-sm text-white">
      {text}
      {url && (
        <>
          {" "}
          <a href={url} className="inline-flex min-h-11 items-center font-semibold text-orange-300 underline underline-offset-4 hover:text-white">
            {label}
          </a>
        </>
      )}
    </aside>
  );
}
