import { siteConfig } from "@/site.config";
import { MapEmbedClient } from "./MapEmbedClient";

/** Server wrapper: the click to load map gets only the business name and address. */
export function MapEmbed() {
  const { address, name } = siteConfig;
  return <MapEmbedClient name={name} full={`${address.street}, ${address.city}, ${address.region} ${address.postalCode}`} />;
}
