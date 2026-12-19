import type { Locale } from "@/lib/routes";

/**
 * The demos are a separate FastAPI app on its own origin. The site links out
 * to it (new tab) rather than embedding it, so it always opens full size.
 */
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL ?? "https://demo.fullcanvas.cz";

/**
 * Typed map of the public demo routes, verified by hand (2026-12, all 200
 * and all carrying the "fictional business, nothing is sent" footer):
 *   /demos       — the catalog of demos by industry
 *   /            — the dental Recepce demo (NOT a catalog)
 *   /autoservis, /hotel, /klinika, /reality, /svatba-generic — per industry
 * `?lang=` is honoured by the catalog and the industry demos (the hotel demo
 * switches language client-side, same URL shape). Private or tokenized demo
 * routes must never be added here.
 */
export const DEMO_PATHS = {
  hub: "/demos",
  recepce: "/",
  autoservis: "/autoservis",
  hotel: "/hotel",
  klinika: "/klinika",
  reality: "/reality",
  svatba: "/svatba-generic",
} as const;

export type DemoKey = keyof typeof DEMO_PATHS;

export function demoUrl(key: DemoKey, locale: Locale): string {
  const path = DEMO_PATHS[key];
  return `${DEMO_URL}${path === "/" ? "/" : path}?lang=${locale}`;
}

/** The dental Recepce demo itself — used by the /demo page and its screenshot. */
export function demoHref(locale: Locale): string {
  return demoUrl("recepce", locale);
}

/** The catalog of all public demos: where "try the demos" buttons lead. */
export function demosHubHref(locale: Locale): string {
  return demoUrl("hub", locale);
}

/**
 * Which public demo an industry service page opens. Pages without their own
 * demo fall back to the catalog, never to an unverified route.
 */
const SERVICE_DEMOS: Record<string, DemoKey> = {
  hotels: "hotel",
  weddings: "svatba",
  clinics: "klinika",
  car: "autoservis",
  realestate: "reality",
  reception: "recepce",
};

export function serviceDemoHref(serviceKey: string, locale: Locale): string {
  const key = SERVICE_DEMOS[serviceKey];
  return key ? demoUrl(key, locale) : demosHubHref(locale);
}
