import Logo from './Logo.jsx'
import { Phone, MapPin, Instagram, Facebook, WhatsApp } from './icons.jsx'
import { company, nav } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="light" />
          <p className="footer__about">
            Çankırı merkezli tur ve gezi organizasyonu. Konforlu araçlar, deneyimli ekip,
            güvenli yolculuk.
          </p>
          <div className="footer__social">
            <a href={company.whatsappHref} aria-label="WhatsApp" target="_blank" rel="noreferrer"><WhatsApp width={20} height={20} /></a>
            <a href={company.instagram} aria-label="Instagram"><Instagram width={20} height={20} /></a>
            <a href={company.facebook} aria-label="Facebook"><Facebook width={20} height={20} /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Menü</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>İletişim</h4>
          <ul>
            <li className="footer__contact"><Phone width={17} height={17} /> <a href={company.phoneHref}>{company.phone}</a></li>
            <li className="footer__contact"><MapPin width={17} height={17} /> <span>{company.address}</span></li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {new Date().getFullYear()} {company.fullName}. Tüm hakları saklıdır.</span>
          <span className="footer__credit">Çankırı · Tur &amp; Gezi Organizasyonu</span>
        </div>
      </div>
    </footer>
  )
}
