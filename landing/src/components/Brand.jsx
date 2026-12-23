import { Link } from 'react-router-dom'

// `size` is the height; the logo file is 2215×447.
export function BrandMark({ size = 40 }) {
  return (
    <img className="logo-img" src={'https://i.imgur.com/vvM5uHx.jpeg'} width={Math.round((size * 2215) / 447)} height={size} alt="SolTrade" />
  )
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-sol">SOL</span>
      <span className="wordmark-trade">TRADE</span>
    </span>
  )
}

export function Logo({ href = '/' }) {
  return (
    <Link className="logo" to={href} aria-label="SolTrade, accueil">
      <BrandMark />
    </Link>
  )
}

export function Postmark({ className = '' }) {
  return (
    <svg className={`postmark ${className}`} viewBox="0 0 220 120" aria-hidden="true">
      <defs>
        <path id="pm-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="60" cy="60" r="56" />
        <circle cx="60" cy="60" r="34" />
        <path d="M122 34c12-6 24 6 36 0s24-6 36 0M122 50c12-6 24 6 36 0s24-6 36 0M122 66c12-6 24 6 36 0s24-6 36 0M122 82c12-6 24 6 36 0s24-6 36 0" />
      </g>
      <text fill="currentColor" fontSize="10.5" letterSpacing="2.2" fontWeight="700">
        <textPath href="#pm-ring">SOLTRADE · EXPORT &amp; LOGISTICS ·</textPath>
      </text>
      <text x="60" y="64" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="800" letterSpacing="1.5">
        DÉPART
      </text>
    </svg>
  )
}

export function WaxSeal({ className = '' }) {
  return (
    <svg className={`wax-seal ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 4c7 0 9 5 15 7s11-1 15 4 1 11 4 16 8 7 8 14-5 9-7 15 1 11-4 15-11 1-16 4-7 8-15 8-9-5-15-7-11 1-15-4-1-11-4-16-8-7-8-14 5-9 7-15-1-11 4-15 11-1 16-4 7-8 15-8z"
        fill="var(--burgundy)"
      />
      <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(0,0,0,.28)" strokeWidth="3" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" transform="translate(-1 -1)" />
      <text x="50" y="61" textAnchor="middle" fontSize="30" fontStyle="italic" fontWeight="800" fill="rgba(0,0,0,.32)">
        ST
      </text>
      <text x="49" y="60" textAnchor="middle" fontSize="30" fontStyle="italic" fontWeight="800" fill="rgba(255,255,255,.14)">
        ST
      </text>
    </svg>
  )
}
