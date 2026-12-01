import type { Locale } from "@/lib/routes";

/**
 * The Recepce demo is a separate FastAPI app on its own origin. The site
 * links out to it (new tab) rather than embedding it, so it always opens
 * full size.
 */
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL ?? "https://demo.fullcanvas.cz";

/**
 * Every "try the demo" button opens the hub of demos by industry
 * (demo.fullcanvas.cz/demos). The hub and most demos are Czech only, so the
 * English site keeps the bilingual hotel demo.
 */
export function demoHref(locale: Locale): string {
  return locale === "cs" ? `${DEMO_URL}/demos` : `${DEMO_URL}/?lang=en`;
}
