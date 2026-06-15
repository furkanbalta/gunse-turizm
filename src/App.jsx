import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Tours from './components/Tours.jsx'
import WhyUs from './components/WhyUs.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { WhatsApp } from './components/icons.jsx'
import { company } from './data.js'

export default function App() {
  return (
    <>
      <a href="#anasayfa" className="skip-link">İçeriğe geç</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tours />
        <WhyUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />

      <a
        href={company.whatsappHref}
        className="wa-float"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp ile yaz"
      >
        <WhatsApp width={28} height={28} />
      </a>
    </>
  )
}
