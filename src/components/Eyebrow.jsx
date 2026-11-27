export default function Eyebrow({ label, name, dash = false, className = '' }) {
  return (
    <p className={`eyebrow ${className}`}>
      {dash && <span className="dash" />}
      <span>{label}</span>
      {name && <span className="chapter-name">— {name}</span>}
    </p>
  )
}
