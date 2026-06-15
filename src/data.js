// ── Tüm site içeriği tek yerden düzenlenebilir ──────────────────────────────
// Telefon, adres, turlar, istatistikler vb. burayı değiştirerek güncelleyin.

export const company = {
  name: 'Günse Turizm',
  fullName: 'Günse Turizm Taşımacılık',
  city: 'Çankırı',
  phone: '+90 545 805 72 24',
  phoneHref: 'tel:+905458057224',
  whatsapp: '905458057224',
  whatsappHref: 'https://wa.me/905458057224',
  email: 'info@gunseturizm.com',
  address: 'Abdulhalik Renda Mah., Lale Sok. No:19, Çankırı Merkez',
  mapsQuery: 'Günse Turizm Taşımacılık, Abdulhalik Renda Mah. Lale Sok. No:19 Çankırı',
  // Çankırı Merkez (yaklaşık) — tam konum için lat/lon güncellenebilir.
  lat: 40.6013,
  lon: 33.6134,
  hours: 'Her gün 08:00 – 22:00',
  instagram: '#',
  facebook: '#',
}

export const nav = [
  { id: 'anasayfa', label: 'Anasayfa' },
  { id: 'hakkimizda', label: 'Hakkımızda' },
  { id: 'turlar', label: 'Turlarımız' },
  { id: 'neden-biz', label: 'Neden Biz' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'iletisim', label: 'İletişim' },
]

// Teklif arama kutusundaki sekmeler
export const tourTypes = [
  'Günübirlik Tur',
  'Doğa Turu',
  'Grup & Okul Gezisi',
  'Özel Tur',
]

export const stats = [
  { value: '15+', label: 'Yıllık tecrübe' },
  { value: '1000+', label: 'Mutlu yolcu' },
  { value: '120+', label: 'Tur rotası' },
  { value: '4.1★', label: 'Memnuniyet puanı' },
]

const img = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const tours = [
  {
    title: 'Günübirlik Kültür Turları',
    desc: 'Çankırı ve çevresinin tarihî ve kültürel rotaları. Sabah çık, akşam evinde ol — rehberli, doyurucu bir gün.',
    img: img('1501785888041-af3ef285b470', 800),
    tags: ['Rehberli', 'Günübirlik'],
  },
  {
    title: 'Ilgaz & Doğa Kaçamakları',
    desc: 'Ilgaz Dağı, yaylalar ve orman rotalarında temiz hava molası. Doğa yürüyüşü ve fotoğraf turları.',
    img: img('1441974231531-c6227db76b6e', 800),
    tags: ['Doğa', 'Hafta sonu'],
  },
  {
    title: 'Grup & Okul Gezileri',
    desc: 'Okullar, dernekler ve kurumlar için planlı, güvenli grup organizasyonları. Hostes ve rehber dahil.',
    img: img('1476514525535-07fb3b4ae5f1', 800),
    tags: ['Grup', 'Okul'],
  },
  {
    title: 'Özel Tur Organizasyonu',
    desc: 'Tarih, güzergah ve program tamamen size özel. Aileler ve özel gruplar için esnek paketler.',
    img: img('1488646953014-85cb44e25828', 800),
    tags: ['Özel', 'Esnek'],
  },
]

export const features = [
  {
    icon: 'bus',
    title: 'Konforlu & Bakımlı Araçlar',
    desc: 'Klimalı, geniş ve düzenli bakımdan geçen modern filo ile yorulmadan seyahat.',
  },
  {
    icon: 'badge',
    title: 'Deneyimli Şoför & Rehber',
    desc: 'Bölgeyi bilen, güler yüzlü ve profesyonel ekip; yolculuğun her anında yanınızda.',
  },
  {
    icon: 'shield',
    title: 'Güvenli & Sigortalı Yolculuk',
    desc: 'Tüm seferler sigortalı, güvenlik öncelikli. Aileniz emin ellerde.',
  },
  {
    icon: 'tag',
    title: 'Uygun & Şeffaf Fiyat',
    desc: 'Sürpriz yok. Net fiyat, net program — bütçenize uygun esnek paketler.',
  },
]

export const gallery = [
  { src: img('1506905925346-21bda4d32df4', 700), alt: 'Bulutların üzerinde dağ zirvesi' },
  { src: img('1454496522488-7a8e488e8606', 700), alt: 'Karlı dağ silsilesi' },
  { src: img('1528127269322-539801943592', 700), alt: 'Koydaki adalar ve tekneler' },
  { src: img('1500530855697-b586d89ba3ee', 700), alt: 'Dağlara uzanan açık yol' },
  { src: img('1517824806704-9040b037703b', 700), alt: 'Yıldızlı gökyüzü altında kamp' },
  { src: img('1501785888041-af3ef285b470', 700), alt: 'Turkuaz gölde tekne turu' },
]

export const heroImg = img('1470071459604-3b5ec3a7fe05', 1600)
export const aboutImg = img('1469474968028-56623f02e42e', 900)
