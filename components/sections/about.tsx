import { SHOW_PRICING, type Content } from "@/lib/content";
import Reveal from "@/components/reveal";
import CropMarks from "@/components/crop-marks";

export default function About({ t }: { t: Content }) {
  return (
    <section id="proc" className="about">
      <div className="container about__inner">
        <Reveal className="about__copy">
          <div className="mono-label">{t.aboutLabel}</div>
          <CropMarks className="about__crop">
            <h2 className="about__head">{t.aboutHead}</h2>
            <p className="about__body">{t.aboutBody}</p>
          </CropMarks>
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
