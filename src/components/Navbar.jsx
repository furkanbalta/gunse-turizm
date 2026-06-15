import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { Phone, Menu, X } from './icons.jsx'
import { company, nav } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('anasayfa')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // Scroll-spy: görünümdeki aktif bölümü bul
      const probe = window.scrollY + 130
      let cur = nav[0].id
      for (const item of nav) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) cur = item.id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#anasayfa" className="nav__brand" aria-label="Günse Turizm anasayfa">
          <Logo variant={scrolled ? 'dark' : 'light'} />
        </a>

        <nav className="nav__links" aria-label="Ana menü">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href={company.phoneHref} className="nav__phone">
            <Phone width={18} height={18} />
            <span>{company.phone}</span>
          </a>
          <a href={company.whatsappHref} className="btn btn--cta nav__cta" target="_blank" rel="noreferrer">
            Teklif Al
          </a>
        </div>

        <button
          className="nav__toggle"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="nav__mobile" role="dialog" aria-label="Mobil menü">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__mobile-link ${active === item.id ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={company.whatsappHref}
            className="btn btn--cta nav__mobile-cta"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Ücretsiz Teklif Al
          </a>
          <a href={company.phoneHref} className="nav__mobile-phone">
            <Phone width={18} height={18} /> {company.phone}
          </a>
        </div>
      )}
    </header>
  )
}
