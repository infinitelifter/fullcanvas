import type { Content } from "@/lib/content";
import type { Locale } from "@/lib/routes";
import { demoUrl, demosHubHref } from "@/lib/demo";
import Reveal from "@/components/reveal";

/**
 * "Try how it would work for you": one card per industry demo, each with a
 * realistic question and a direct link to that public demo (new tab). The
 * targets live in lib/demo.ts and are verified routes only.
 */
export default function DemoShowcase({ t, locale }: { t: Content; locale: Locale }) {
  const s = t.showcase;
  return (
    <section id="ukazka" className="showcase">
      <div className="container showcase__inner">
        <Reveal className="showcase__head">
          <div className="mono-label">{s.label}</div>
          <h2 className="section-title">{s.title}</h2>
          <p className="showcase__lead">{s.lead}</p>
        </Reveal>
        <div className="showcase__grid">
          {s.cards.map((card) => (
            <Reveal key={card.demo} className="showcase__cell">
              <a
                href={demoUrl(card.demo, locale)}
                target="_blank"
                rel="noopener"
                className="showcase__card"
              >
                <span className="showcase__industry">{card.industry}</span>
                <span className="showcase__question">{card.question}</span>
                <span className="showcase__action">{card.action}</span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="showcase__foot">
          <p className="showcase__note">{s.note}</p>
          <a href={demosHubHref(locale)} target="_blank" rel="noopener" className="showcase__all">
            {s.allLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
