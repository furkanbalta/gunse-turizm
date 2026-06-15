// Günse Turizm logosu — güneş + perspektif yol amblemi + wordmark.
// variant: 'dark' (açık zeminde, lacivert yazı) | 'light' (koyu zeminde, beyaz yazı)
export default function Logo({ variant = 'dark', showText = true, size = 40 }) {
  return (
    <span className={`logo logo--${variant}`}>
      <Emblem size={size} />
      {showText && (
        <span className="logo__text">
          <span className="logo__name">Günse</span>
          <span className="logo__sub">TURİZM · ÇANKIRI</span>
        </span>
      )}
    </span>
  )
}

function Emblem({ size = 40 }) {
  return (
    <svg
      className="logo__mark"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Günse Turizm logosu"
    >
      <defs>
        <clipPath id="logoClip">
          <circle cx="24" cy="24" r="23" />
        </clipPath>
      </defs>
      <circle cx="24" cy="24" r="23" fill="#0B2E4F" />
      <circle cx="24" cy="24" r="22" fill="none" stroke="#F2870D" strokeWidth="1.4" opacity="0.55" />
      <g clipPath="url(#logoClip)">
        <circle cx="24" cy="20" r="6.4" fill="#F2870D" />
        <g stroke="#FBB040" strokeWidth="1.5" strokeLinecap="round">
          <line x1="24" y1="9.5" x2="24" y2="12.4" />
          <line x1="15.7" y1="11.7" x2="17.2" y2="14.2" />
          <line x1="32.3" y1="11.7" x2="30.8" y2="14.2" />
        </g>
        <path d="M11 41 L20.5 27 L27.5 27 L37 41 Z" fill="#EAF2FB" />
        <g stroke="#F2870D" strokeWidth="2" strokeLinecap="round">
          <line x1="24" y1="29" x2="24" y2="32.4" />
          <line x1="24" y1="35.2" x2="24" y2="38.6" />
        </g>
      </g>
    </svg>
  )
}

export { Emblem }
