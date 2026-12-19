import type { Locale } from "@/lib/routes";

/**
 * THE one place with public starting prices. Everything on the site that
 * shows an amount (homepage steps, the price strip, the custom-development
 * page) reads from here, in both languages, so a price is never edited in
 * one locale and forgotten in the other.
 *
 * These are standard starting offers, not client quotes. `scope` says what
 * the entry amount actually covers, and is always rendered next to the
 * amount — an amount without its scope line is how misunderstandings start.
 */

export interface PriceItem {
  amount: Record<Locale, string>;
  scope: Record<Locale, string>;
}

export const PRICING = {
  website: {
    amount: { cs: "od 80 000 Kč", en: "from 80,000 CZK" },
    scope: {
      cs: "Firemní prezentace s poptávkovým formulářem. E-shopy a portály podle rozsahu.",
      en: "A company site with an enquiry form. E-shops and portals priced by scope.",
    },
  },
  automationSetup: {
    amount: { cs: "od 49 000 Kč", en: "from 49,000 CZK" },
    scope: {
      cs: "Jeden zdroj poptávek, jeden typ dotazu, odpovědi jako koncepty ke schválení. Složitější integrace oceníme zvlášť.",
      en: "One inquiry source, one type of request, replies as drafts for approval. Complex integrations are priced separately.",
    },
  },
  automationOps: {
    amount: { cs: "od 9 900 Kč/měs", en: "from 9,900 CZK/mo" },
    scope: {
      cs: "Dohled a úpravy v dohodnutém rozsahu. Platí se, jen dokud provoz necháváte na nás.",
      en: "Monitoring and adjustments within the agreed scope. Paid only while we run it for you.",
    },
  },
  appsIntegrations: {
    amount: { cs: "cena podle rozsahu", en: "priced by scope" },
    scope: {
      cs: "Aplikace a integrace oceníme písemně po úvodní konzultaci.",
      en: "Applications and integrations are quoted in writing after the first consultation.",
    },
  },
} as const satisfies Record<string, PriceItem>;

export type PriceKey = keyof typeof PRICING;

export function price(key: PriceKey, locale: Locale): string {
  return PRICING[key].amount[locale];
}

export function priceScope(key: PriceKey, locale: Locale): string {
  return PRICING[key].scope[locale];
}
