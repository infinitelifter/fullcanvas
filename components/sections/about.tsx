import Image from "next/image";
import { SHOW_PRICING, type Content } from "@/lib/content";
import type { Locale } from "@/lib/routes";
import { demosHubHref } from "@/lib/demo";
import Reveal from "@/components/reveal";
import CropMarks from "@/components/crop-marks";
import screenshot from "@/public/demos-catalog-screenshot.jpg";

export default function About({ t, locale }: { t: Content; locale: Locale }) {
  return (
    <section id="proc" className="about">
      <div className="container about__inner about__inner--split">
        <Reveal className="about__copy">
          <div className="mono-label">{t.aboutLabel}</div>
          <CropMarks className="about__crop">
            <h2 className="about__head">{t.aboutHead}</h2>
            <p className="about__body">{t.aboutBody}</p>
          </CropMarks>
        </Reveal>
        <Reveal className="product__frame about__frame">
          {/* The "canvas": a brush stroke behind the screenshot's bottom-right corner. */}
          <img src="/canvas-brush.png" alt="" aria-hidden="true" className="product__canvas" width={441} height={577} loading="lazy" decoding="async" />
          <div className="browser">
            <div className="browser__bar" aria-hidden="true">
              <span className="browser__dot" />
              <span className="browser__dot" />
              <span className="browser__dot" />
              <span className="browser__url">demo.fullcanvas.cz</span>
            </div>
            <a href={demosHubHref(locale)} target="_blank" rel="noopener" aria-label={t.showcase.allLabel}>
              <Image src={screenshot} alt={t.showcase.frameAlt} sizes="(max-width: 980px) 100vw, 520px" className="browser__img" placeholder="blur" />
            </a>
          </div>
        </Reveal>
      </div>
      {SHOW_PRICING && (
        <div className="price-line">
          <div className="container">
            <div className="price-line__label">{t.priceLabel}</div>
            <dl className="price-line__grid">
              {t.prices.map((price) => (
                <div key={price.k} className="price-line__cell">
                  <dt className="price-line__item">{price.k}</dt>
                  <dd>
                    <span className="price-line__value">{price.v}</span>
                    {price.scope && <span className="price-line__scope">{price.scope}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
