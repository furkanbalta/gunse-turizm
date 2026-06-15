import Reveal from './Reveal.jsx'
import { ArrowRight } from './icons.jsx'
import { tours, company } from '../data.js'

export default function Tours() {
  return (
    <section id="turlar" className="section tours">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Turlarımız</span>
          <h2 className="section__title">Size en uygun rotayı seçin</h2>
          <p className="section__desc">
            Her bütçeye ve her gruba uygun gezi seçenekleri. Aradığınızı bulamazsanız,
            size özel program da hazırlıyoruz.
          </p>
        </Reveal>

        <div className="tours__grid">
          {tours.map((t, i) => (
            <Reveal className="tour-card" key={t.title} delay={i * 80}>
              <div className="tour-card__media">
                <img src={t.img} alt={t.title} loading="lazy" />
                <div className="tour-card__tags">
                  {t.tags.map((tag) => (
                    <span className="tour-card__tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="tour-card__body">
                <h3 className="tour-card__title">{t.title}</h3>
                <p className="tour-card__desc">{t.desc}</p>
                <a
                  href={company.whatsappHref}
                  className="tour-card__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Bilgi &amp; teklif al <ArrowRight width={17} height={17} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
