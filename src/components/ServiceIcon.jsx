const P = { stroke: '#F5F6F0', strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
const L = '#86C530'

export default function ServiceIcon({ name }) {
  return (
    <span className="svc-icon" aria-hidden="true">
      <svg viewBox="0 0 40 40" width="40" height="40">
        {name === 'social' && (<>
          <rect x="11" y="5" width="18" height="30" rx="4" {...P} />
          <path d="M17 30h6" {...P} />
          <circle cx="20" cy="17" r="4" fill={L} />
        </>)}
        {name === 'content' && (<>
          <rect x="5" y="11" width="22" height="18" rx="4" {...P} />
          <path d="M27 17l8-4v14l-8-4" {...P} />
          <path d="M14 16v8l6-4z" fill={L} />
        </>)}
        {name === 'design' && (<>
          <path d="M20 4 30 18 20 36 10 18z" {...P} />
          <path d="M20 22v14" {...P} />
          <circle cx="20" cy="19" r="2.6" fill={L} />
        </>)}
        {name === 'story' && (<>
          <path d="M7 9h26v17H17l-7 6v-6H7z" {...P} />
          <path d="M20 23s-6-3.6-6-7.4c0-2 1.5-3.3 3.2-3.3 1.2 0 2.2.7 2.8 1.7.6-1 1.6-1.7 2.8-1.7 1.7 0 3.2 1.3 3.2 3.3C26 19.4 20 23 20 23z" fill={L} />
        </>)}
        {name === 'strategy' && (<>
          <circle cx="20" cy="20" r="14" {...P} />
          <circle cx="20" cy="20" r="7" {...P} />
          <circle cx="20" cy="20" r="2.6" fill={L} />
          <path d="M30 10l4-4" {...P} />
        </>)}
        {name === 'web' && (<>
          <rect x="4" y="8" width="26" height="20" rx="3" {...P} />
          <path d="M4 13h26" {...P} />
          <rect x="24" y="16" width="12" height="20" rx="2.5" fill="#0B0E2E" stroke="#F5F6F0" strokeWidth="2.2" />
          <path d="M11 19l-3 2.5 3 2.5M17 19l3 2.5-3 2.5" stroke={L} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="30" cy="32" r="1.4" fill={L} />
        </>)}
        {name === 'performance' && (<>
          <path d="M6 33h28" {...P} />
          <path d="M9 27l8-8 6 5 10-12" {...P} />
          <path d="M31 4l1.4 3.6L36 9l-3.6 1.4L31 14l-1.4-3.6L26 9l3.6-1.4z" fill={L} />
        </>)}
      </svg>
    </span>
  )
}
