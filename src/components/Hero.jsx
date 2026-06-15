import QuoteSearch from './QuoteSearch.jsx'
import { Star, Shield, Check } from './icons.jsx'
import { heroImg } from '../data.js'

export default function Hero() {
  return (
    <section id="anasayfa" className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${heroImg})` }} aria-hidden />
      <div className="hero__overlay" aria-hidden />

      <div className="hero__content">
        <span className="hero__eyebrow">Çankırı'nın gezi &amp; tur uzmanı</span>
        <h1 className="hero__title">
          Hayalindeki rotayı seç,<br />
          <span className="hero__accent">gerisini bize bırak</span>
        </h1>
        <p className="hero__sub">
          Günübirlik kültür turları, Ilgaz doğa kaçamakları ve özel grup gezileri.
          Dakikalar içinde ücretsiz teklif al.
        </p>

        <QuoteSearch />

        <ul className="hero__trust">
          <li><Star width={17} height={17} className="hero__trust-star" /> 4.1 puan · Google &amp; Yandex</li>
          <li><Check width={18} height={18} /> 1000+ mutlu yolcu</li>
          <li><Shield width={18} height={18} /> Güvenli &amp; sigortalı yolculuk</li>
        </ul>
      </div>
    </section>
  )
}
