import { useState } from 'react'
import { MapPin, Calendar, Users, Search, Compass } from './icons.jsx'
import { company, tourTypes } from '../data.js'

// ucuzabilet tarzı "tur teklif" arama kutusu — gönderince WhatsApp'a iletir.
export default function QuoteSearch() {
  const [type, setType] = useState(tourTypes[0])
  const [from, setFrom] = useState('Çankırı')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')
  const [people, setPeople] = useState(2)

  const submit = (e) => {
    e.preventDefault()
    const text =
      `Merhaba, tur teklifi almak istiyorum.%0A` +
      `Tur türü: ${type}%0A` +
      `Kalkış: ${from || '—'}%0A` +
      `Nereye: ${to || '—'}%0A` +
      `Tarih: ${date || '—'}%0A` +
      `Kişi: ${people}`
    window.open(`${company.whatsappHref}?text=${text}`, '_blank', 'noreferrer')
  }

  return (
    <form className="quote" onSubmit={submit}>
      <div className="quote__tabs" role="tablist" aria-label="Tur türü">
        {tourTypes.map((t) => (
          <button
            type="button"
            key={t}
            role="tab"
            aria-selected={type === t}
            className={`quote__tab ${type === t ? 'is-active' : ''}`}
            onClick={() => setType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="quote__fields">
        <label className="quote__field">
          <span className="quote__label"><MapPin width={16} height={16} /> Kalkış</span>
          <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Çankırı" />
        </label>

        <label className="quote__field">
          <span className="quote__label"><Compass width={16} height={16} /> Nereye / Destinasyon</span>
          <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Örn. Ilgaz, Safranbolu…" />
        </label>

        <label className="quote__field">
          <span className="quote__label"><Calendar width={16} height={16} /> Tarih</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>

        <label className="quote__field quote__field--sm">
          <span className="quote__label"><Users width={16} height={16} /> Kişi</span>
          <input
            type="number"
            min="1"
            max="60"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
        </label>

        <button type="submit" className="quote__submit">
          <Search width={20} height={20} />
          <span>Teklif Al</span>
        </button>
      </div>
    </form>
  )
}
