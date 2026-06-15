import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { Phone, WhatsApp, MapPin, Clock, Mail, ArrowRight } from './icons.jsx'
import { company } from '../data.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', tour: '', message: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const text = `Merhaba, ben ${form.name || '—'}.%0A` +
      `Telefon: ${form.phone || '—'}%0A` +
      `İlgilendiğim tur: ${form.tour || '—'}%0A` +
      `Mesaj: ${form.message || '—'}`
    window.open(`${company.whatsappHref}?text=${text}`, '_blank', 'noreferrer')
  }

  // OpenStreetMap embed (anahtarsız, iframe'de güvenle çalışır)
  const d = 0.02
  const bbox = `${company.lon - d}%2C${company.lat - d * 0.6}%2C${company.lon + d}%2C${company.lat + d * 0.6}`
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${company.lat}%2C${company.lon}`
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapsQuery)}`

  return (
    <section id="iletisim" className="section contact">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">İletişim</span>
          <h2 className="section__title">Yola çıkmaya hazır mısınız?</h2>
          <p className="section__desc">
            Formu doldurun, en kısa sürede dönelim. Dilerseniz doğrudan telefon ya da
            WhatsApp'tan da ulaşabilirsiniz.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <a className="contact__row" href={company.phoneHref}>
              <span className="contact__row-icon"><Phone width={20} height={20} /></span>
              <span><strong>Telefon</strong>{company.phone}</span>
            </a>
            <a className="contact__row" href={company.whatsappHref} target="_blank" rel="noreferrer">
              <span className="contact__row-icon contact__row-icon--wa"><WhatsApp width={20} height={20} /></span>
              <span><strong>WhatsApp</strong>Mesaj gönderin</span>
            </a>
            <div className="contact__row">
              <span className="contact__row-icon"><MapPin width={20} height={20} /></span>
              <span><strong>Adres</strong>{company.address}</span>
            </div>
            <div className="contact__row">
              <span className="contact__row-icon"><Clock width={20} height={20} /></span>
              <span><strong>Çalışma saatleri</strong>{company.hours}</span>
            </div>
            <div className="contact__row">
              <span className="contact__row-icon"><Mail width={20} height={20} /></span>
              <span><strong>E-posta</strong>{company.email}</span>
            </div>

            <div className="contact__map">
              <iframe
                title="Günse Turizm konumu — Çankırı"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a className="contact__map-link" href={directionsHref} target="_blank" rel="noreferrer">
                <MapPin width={16} height={16} /> Google Haritalar'da aç
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={80}>
            <form className="contact__form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="name">Ad Soyad <span className="req">*</span></label>
                <input id="name" name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Adınız" />
              </div>
              <div className="field">
                <label htmlFor="phone">Telefon <span className="req">*</span></label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={update} required autoComplete="tel" placeholder="05xx xxx xx xx" />
              </div>
              <div className="field">
                <label htmlFor="tour">İlgilendiğiniz tur</label>
                <select id="tour" name="tour" value={form.tour} onChange={update}>
                  <option value="">Seçiniz (opsiyonel)</option>
                  <option>Günübirlik Kültür Turları</option>
                  <option>Ilgaz &amp; Doğa Kaçamakları</option>
                  <option>Grup &amp; Okul Gezileri</option>
                  <option>Özel Tur Organizasyonu</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Mesajınız</label>
                <textarea id="message" name="message" rows="4" value={form.message} onChange={update} placeholder="Kaç kişi, hangi tarih, nereye gitmek istiyorsunuz?" />
              </div>
              <button type="submit" className="btn btn--cta btn--lg contact__submit">
                WhatsApp'tan Gönder <ArrowRight width={20} height={20} />
              </button>
              <p className="contact__note">Formu gönderince WhatsApp üzerinden bize iletilir.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
