// Invented partners, drawn here as stand-ins. Replace them with the logos of real
// partners, with their permission, before the site goes public.
const partners = [
  { name: 'Oasis Négoce', color: '#5e7552', mark: <path d="M20 3c8 9 12 15 12 21a12 12 0 0 1-24 0c0-6 4-12 12-21zm0 11c-4 5-6 8-6 11a6 6 0 0 0 6 6z" fillRule="evenodd" /> },
  { name: 'Numidia Fret', color: '#213a5c', mark: <path d="M4 26h32l-5 9H9zM10 23v-9h8v9zM20 23V9h8v14z" /> },
  { name: 'Tell Agro', color: '#b63a3a', mark: <path d="M4 32c6-14 13-14 17-4 3-7 9-8 15 4zM28 6a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" /> },
  { name: 'Union Primeurs', color: '#8a4b1f', mark: <path d="M20 12c9 0 13 5 13 12s-5 12-13 12S7 31 7 24s4-12 13-12zm0-2c0-4 3-7 8-7 0 5-3 7-8 7z" /> },
  { name: 'Sahara Froid', color: '#2f7391', mark: <path d="M18.5 4h3v13l11-6.500 1.500 2.600L23 20l11 6.900-1.500 2.600L21.500 23v13h-3V23l-11 6.500L6 26.900 17 20 6 13.100l1.500-2.600 11 6.500z" /> },
  { name: 'Cercle Export Sud', color: '#74303b', mark: <path fillRule="evenodd" d="M20 4a16 16 0 1 1 0 32 16 16 0 0 1 0-32zm0 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-5 14l10-10v10z" /> },
  { name: 'Atlas Certif', color: '#4a5f41', mark: <path fillRule="evenodd" d="M20 3l14 5v11c0 9-6 15-14 18C12 34 6 28 6 19V8zm-2.500 23L29 14.500 26.500 12l-9 9-4-4L11 19.500z" /> },
  { name: 'Porto Transit', color: '#a87322', mark: <path d="M4 12l16-8 16 8v4H4zM7 19h6v13H7zM17 19h6v13h-6zM27 19h6v13h-6zM4 34h32v3H4z" /> },
]

function Row({ hidden }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {partners.map((p) => (
        <li key={p.name} style={{ color: p.color }}>
          <svg viewBox="0 0 40 40" width="40" height="40" fill="currentColor" aria-hidden="true">
            {p.mark}
          </svg>
          {p.name}
        </li>
      ))}
    </ul>
  )
}

export function Partners() {
  return (
    <div className="partners" role="region" aria-label="Partenaires" data-reveal>
      <h3>Nos partenaires</h3>
      <div className="partners-window">
        {/* The list is there twice so the loop has no visible seam. */}
        <div className="partners-belt">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
