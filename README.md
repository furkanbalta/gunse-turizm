# Günse Turizm Taşımacılık · Çankırı

Çankırı merkezli tur & gezi organizasyonu firması için tanıtım web sitesi.
Günübirlik kültür turları, Ilgaz doğa kaçamakları, grup/okul gezileri ve özel tur organizasyonu.

**Teknoloji:** React + Vite (tek sayfa, statik). Görseller Unsplash, harita OpenStreetMap,
iletişim formu WhatsApp'a yönlendirir. Backend gerektirmez.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # production çıktısı -> dist/
npm run preview  # build'i önizle
```

## İçeriği düzenleme

Telefon, adres, turlar, istatistikler ve sosyal linkler tek dosyada:
[`src/data.js`](src/data.js).

## Yayınlama

- **Vercel / Netlify:** repoyu içe aktarın; framework otomatik algılanır (`npm run build`, çıktı `dist`).
- **GitHub Pages:** `.github/workflows/deploy.yml` her `main` push'unda otomatik build alıp yayınlar.
  Ayarlar → Pages → Source: **GitHub Actions** seçilmelidir. (Repo adı `gunse-turizm` varsayılır;
  farklıysa workflow içindeki `VITE_BASE` güncellenmeli.)
