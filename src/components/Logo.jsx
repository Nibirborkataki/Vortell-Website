import { useId } from 'react'
import { V_PATH } from './vpath'
import wordmark from '../assets/wordmark.png'
import tagline from '../assets/tagline.png'

export function VMark({ className = '', ...rest }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="-2 -2 268 204" aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id={`vg-${id}`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#86C530" />
          <stop offset="0.5" stopColor="#2DB38C" />
          <stop offset="1" stopColor="#10A9E3" />
        </linearGradient>
      </defs>
      <path fill={`url(#vg-${id})`} fillRule="evenodd" d={V_PATH} />
    </svg>
  )
}

export function Wordmark({ className = '' }) {
  return <img className={className} src={wordmark} alt="Vortell" width="275" height="81" draggable="false" />
}

export function Tagline({ className = '' }) {
  return <img className={className} src={tagline} alt="Story. Strategy. Impact." width="406" height="30" draggable="false" />
}

export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <VMark className="logo__v" />
      <Wordmark className="logo__word" />
      <Tagline className="logo__tag" />
    </span>
  )
}
