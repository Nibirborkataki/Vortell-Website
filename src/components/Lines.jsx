/** Heading split into masked lines: <Lines as="h2" lines={['Every brand', <>has a <em>story.</em></>]} /> */
export default function Lines({ as: Tag = 'h2', lines, className = '', ...rest }) {
  return (
    <Tag className={className} {...rest}>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span className="line-inner">{l}</span>
        </span>
      ))}
    </Tag>
  )
}
