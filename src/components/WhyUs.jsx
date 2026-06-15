import Reveal from './Reveal.jsx'
import { icons } from './icons.jsx'
import { features, company } from '../data.js'

export default function WhyUs() {
  return (
    <section id="neden-biz" className="section why">
      <div className="why__bg" aria-hidden />
      <div className="container why__inner">
        <Reveal className="section__head section__head--light">
          <span className="eyebrow eyebrow--light">Neden Günse?</span>
          <h2 className="section__title section__title--light">Güvenle yola çıkmanız için</h2>
          <p className="section__desc section__desc--light">
            Yolculuğun keyfini çıkarmanız bizim işimiz. Gerisini bize bırakın.
          </p>
        </Reveal>

        <div className="why__grid">
          {features.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <Reveal className="feature" key={f.title} delay={i * 70}>
                <span className="feature__icon">
                  <Icon width={26} height={26} />
                </span>
                <h3 className="feature__title">{f.title}</h3>
                <p className="feature__desc">{f.desc}</p>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="why__cta">
          <p>Aklınızdaki rotayı birlikte planlayalım.</p>
          <a href={company.whatsappHref} className="btn btn--cta btn--lg" target="_blank" rel="noreferrer">
            Hemen Teklif Al
          </a>
        </Reveal>
      </div>
    </section>
  )
}
