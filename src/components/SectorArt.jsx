/** Flat illustrations for the three sector cards (Government, Education, Food & Agro). */
export function GovArt() {
  return (
    <svg viewBox="0 0 600 330" className="sector-art" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">
      <circle cx="140" cy="100" r="135" fill="none" stroke="rgba(245,246,240,.35)" strokeWidth="2.5" strokeDasharray="6 10" />
      <path className="sector-art__orbit" d="M30 150 C 80 40, 220 40, 270 110" fill="none" stroke="#10A9E3" strokeWidth="4" strokeDasharray="8 12" strokeLinecap="round" />
      <circle cx="330" cy="170" r="54" fill="#86C530" />
      <text x="330" y="182" textAnchor="middle" fontFamily="Space Grotesk Variable, sans-serif" fontSize="34" letterSpacing="2" fill="#0B0E2E">Open</text>
      <path d="M360 100 L465 50 L570 100 Z" fill="#F5F6F0" />
      <circle cx="465" cy="62" r="9" fill="#86C530" />
      <rect x="370" y="110" width="190" height="14" fill="#F5F6F0" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={385 + i * 37} y="134" width="16" height="104" fill="#F5F6F0" />)}
      <rect x="362" y="246" width="206" height="16" fill="#F5F6F0" />
    </svg>
  )
}

export function EduArt() {
  return (
    <svg viewBox="0 0 600 330" className="sector-art" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">
      <circle cx="490" cy="72" r="50" fill="#86C530" />
      <path d="M330 106 C 380 92, 420 96, 455 116 L455 260 C 420 240, 380 236, 330 250 Z" fill="#F5F6F0" />
      <path d="M580 106 C 530 92, 490 96, 455 116 L455 260 C 490 240, 530 236, 580 250 Z" fill="#E6EFEA" />
      <path d="M455 116 L455 260" stroke="#0B0E2E" strokeWidth="3" />
      {[0, 1, 2].map((i) => <path key={i} d={`M352 ${150 + i * 26} h80`} stroke="#2DB38C" strokeWidth="5" strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M478 ${150 + i * 26} h80`} stroke="#2DB38C" strokeWidth="5" strokeLinecap="round" />)}
      <path d="M385 40 L455 12 L525 40 L455 68 Z" fill="#0B0E2E" />
      <path d="M512 46 v34" stroke="#0B0E2E" strokeWidth="4" />
    </svg>
  )
}

export function AgroArt() {
  const stalk = (x, h) => (
    <g key={x}>
      <path d={`M${x} 300 V${300 - h}`} stroke="#0B0E2E" strokeWidth="3" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <ellipse cx={x - 9} cy={300 - h + 22 + k * 22} rx="7" ry="12" transform={`rotate(-28 ${x - 9} ${300 - h + 22 + k * 22})`} fill="#F5F6F0" />
          <ellipse cx={x + 9} cy={300 - h + 14 + k * 22} rx="7" ry="12" transform={`rotate(28 ${x + 9} ${300 - h + 14 + k * 22})`} fill="#F5F6F0" />
        </g>
      ))}
    </g>
  )
  return (
    <svg viewBox="0 0 600 330" className="sector-art" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">
      <circle className="sector-art__sun" cx="470" cy="110" r="72" fill="#FFD84D" />
      <path d="M0 300 C 200 250, 400 240, 600 270 V330 H0 Z" fill="rgba(11,14,46,.12)" />
      {[[330, 150], [380, 170], [430, 140], [480, 165], [530, 150]].map(([x, h]) => stalk(x, h))}
    </svg>
  )
}
