import Reveal from './Reveal.jsx'
import { gallery } from '../data.js'

export default function Gallery() {
  return (
    <section id="galeri" className="section gallery">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Galeri</span>
          <h2 className="section__title">Rotalardan kareler</h2>
          <p className="section__desc">
            Gezdiğimiz yerlerden bir esinti. Kendi fotoğraflarınızla kolayca güncellenebilir.
          </p>
        </Reveal>

        <div className="gallery__grid">
          {gallery.map((g, i) => (
            <Reveal className={`gallery__item gallery__item--${i % 5}`} key={g.src} delay={i * 50}>
              <img src={g.src} alt={g.alt} loading="lazy" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
