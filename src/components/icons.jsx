// Tek bir tutarlı ikon ailesi (Lucide tarzı, stroke 1.7, currentColor).
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const Bus = (p) => (
  <svg {...base} {...p}>
    <path d="M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11" />
    <path d="M4 11h16" />
    <path d="M4 17h16v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2M8 17v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2" />
    <circle cx="8" cy="14" r=".6" /><circle cx="16" cy="14" r=".6" />
  </svg>
)

export const Badge = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
  </svg>
)

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

export const Tag = (p) => (
  <svg {...base} {...p}>
    <path d="M3 8.5V4a1 1 0 0 1 1-1h4.5a2 2 0 0 1 1.4.6l9 9a2 2 0 0 1 0 2.8l-4.5 4.5a2 2 0 0 1-2.8 0l-9-9A2 2 0 0 1 3 8.5Z" />
    <circle cx="7" cy="7" r="1.3" />
  </svg>
)

export const Phone = (p) => (
  <svg {...base} {...p}>
    <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 16l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
)

export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.18-1.36a9.9 9.9 0 0 0 4.86 1.24h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.9 9.9 0 0 0 12.04 2Zm0 1.84c2.18 0 4.22.85 5.76 2.39a8.1 8.1 0 0 1 2.39 5.73c0 4.5-3.66 8.12-8.16 8.12-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.07.8.82-3-.2-.31a8.06 8.06 0 0 1-1.25-4.32c0-4.5 3.66-8.12 8.15-8.12Zm-2.78 4.4c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.18 1.85 2.96 4.6 4.04 2.28.9 2.74.72 3.24.67.5-.04 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.24-.18-.5-.31-.26-.13-1.6-.79-1.84-.88-.25-.09-.43-.13-.6.13-.18.26-.7.88-.86 1.06-.16.18-.31.2-.58.07-.26-.13-1.13-.42-2.15-1.33-.8-.71-1.33-1.59-1.49-1.85-.16-.26-.02-.4.11-.53.12-.12.26-.31.4-.46.13-.16.17-.27.26-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.43-.82-1.96-.21-.51-.43-.44-.59-.45h-.5Z" />
  </svg>
)

export const MapPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
)

export const Clock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Star = (p) => (
  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor" aria-hidden {...p}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
  </svg>
)

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="m4 12 5 5L20 6" />
  </svg>
)

export const Menu = (p) => (
  <svg {...base} {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

export const X = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </svg>
)

export const Facebook = (p) => (
  <svg {...base} {...p}>
    <path d="M14 9V7c0-1 .5-1.5 1.7-1.5H17V2.5h-2.5C12 2.5 11 4 11 6.3V9H8.5v3H11v9.5h3V12h2.3l.5-3H14Z" />
  </svg>
)

export const Calendar = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M8 2.5v4M16 2.5v4" />
  </svg>
)

export const Users = (p) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
    <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 20a5.5 5.5 0 0 0-3-4.9" />
  </svg>
)

export const Search = (p) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
)

export const Compass = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </svg>
)

export const icons = { bus: Bus, badge: Badge, shield: Shield, tag: Tag }
