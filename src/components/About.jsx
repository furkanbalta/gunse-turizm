import Reveal from './Reveal.jsx'
import { Check } from './icons.jsx'
import { stats, aboutImg } from '../data.js'

const points = [
  'Çankırı merkezli yerel ekip',
  'Bireysel, aile ve kurumsal gruplar',
  'Esnek program ve güzergah seçenekleri',
  'Baştan sona şeffaf fiyatlandırma',
]

export default function About() {
  return (
    <section id="hakkimizda" className="section about">
      <div className="container about__grid">
        <Reveal className="about__media">
          <img src={aboutImg} alt="Sis altındaki yeşil dağlarda doğa molası" loading="lazy" />
          <div className="about__badge">
            <span className="about__badge-num">15+</span>
            <span className="about__badge-text">yıllık yol arkadaşlığı</span>
          </div>
        </Reveal>

        <Reveal className="about__body" delay={80}>
          <span className="eyebrow">Hakkımızda</span>
          <h2 className="section__title">Çankırı'nın yerel gezi rehberiniz</h2>
          <p className="about__lead">
            Günse Turizm olarak yıllardır Çankırı ve çevresinde tur ve gezi organizasyonu
            yapıyoruz. Amacımız tek: yola çıkarken hissettiğiniz heyecanı, dönüşte güzel bir
            anıya çevirmek.
          </p>
          <p className="about__text">
            Konforlu ve bakımlı araçlarımız, bölgeyi avucunun içi gibi bilen rehber ve
            şoförlerimizle; günübirlik kültür turlarından doğa kaçamaklarına, okul gezilerinden
            özel organizasyonlara kadar her ölçekte yolculuğu sizin için planlıyoruz.
          </p>

          <ul className="about__points">
            {points.map((p) => (
              <li key={p}><Check width={18} height={18} /> {p}</li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="container stats">
        {stats.map((s, i) => (
          <Reveal className="stats__item" key={s.label} delay={i * 70}>
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
