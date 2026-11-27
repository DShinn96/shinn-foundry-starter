import { siteConfig } from "@/site.config";
import { MobileNavClient } from "./MobileNavClient";

/** Server wrapper: hands the mobile menu only the links and phone it shows. */
export function MobileNav() {
  const { nav, phone, phoneHref, cta } = siteConfig;
  return <MobileNavClient nav={nav} phone={phone} phoneHref={phoneHref} cta={cta} />;
}
