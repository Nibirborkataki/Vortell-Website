import { useId, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Tello, the Vortell storyteller.
 * Built from simple SVG parts so GSAP can animate blinking, waving, bobbing.
 *
 * pose: 'wave' | 'sad' | 'idea' | 'plane' | 'write' | 'point' | 'rest'
 */
const BODY = '#14A6E2'
const BODY_SHADE = '#0B87C7'
const LIMB = '#129BD8'
const LEGS = '#6C5CE0'
const FEET = '#1D2370'
const INK = '#0B0E2E'
const INDIGO = '#2D2CAB'
const LIME = '#86C530'

const ARMS = {
  rest: {
    l: ['M46 150 Q34 168 32 186', [32, 190]],
    r: ['M154 150 Q166 168 168 186', [168, 190]],
  },
  sad: {
    l: ['M46 152 Q38 172 40 192', [40, 196]],
    r: ['M154 152 Q162 172 160 192', [160, 196]],
  },
  wave: {
    l: ['M46 150 Q34 168 32 186', [32, 190]],
    r: ['M154 146 Q174 132 182 108', [184, 103]],
  },
  point: {
    l: ['M46 150 Q34 168 32 186', [32, 190]],
    r: ['M154 150 Q178 152 202 146', [206, 145]],
  },
  idea: {
    l: ['M46 150 Q34 168 32 186', [32, 190]],
    r: ['M152 134 Q162 112 162 88', [162, 83]],
  },
  plane: {
    l: ['M46 146 Q30 140 16 130', [12, 127]],
    r: ['M154 146 Q170 140 184 130', [188, 127]],
  },
  write: {
    l: ['M46 150 Q34 168 32 186', [32, 190]],
    r: ['M152 150 Q142 172 122 174', [118, 174]],
  },
}

export default function Tello({ pose = 'rest', className = '', idle = true, title = 'Tello, the Vortell storyteller' }) {
  const uid = useId().replace(/:/g, '')
  const root = useRef(null)
  const arms = ARMS[pose] || ARMS.rest
  const happy = pose !== 'sad'

  useLayoutEffect(() => {
    if (!idle || prefersReducedMotion()) return
    const q = gsap.utils.selector(root)
    const ctx = gsap.context(() => {
      // blink
      const blink = gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: Math.random() * 2 })
      blink.to(q('.t-eye'), { scaleY: 0.08, duration: 0.07, transformOrigin: '50% 50%', ease: 'power1.in' })
        .to(q('.t-eye'), { scaleY: 1, duration: 0.12, ease: 'power1.out' })
      // gentle bob
      gsap.to(q('.t-bob'), { y: -5, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      // antenna wiggle
      gsap.fromTo(q('.t-antenna'), { rotation: -6 }, {
        rotation: 7, svgOrigin: '104 54', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1,
      })
      if (pose === 'wave') {
        gsap.fromTo(q('.t-arm-r'), { rotation: -14 }, {
          rotation: 16, svgOrigin: '154 146', duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: -1,
        })
      }
      if (pose === 'write') {
        gsap.to(q('.t-arm-r'), { x: 6, y: -3, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      }
      if (pose === 'idea') {
        gsap.to(q('.t-bulb-glow'), { opacity: 0.9, scale: 1.15, transformOrigin: '50% 50%', duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      }
      if (pose === 'sad') {
        gsap.to(q('.t-pupil'), { x: -2, y: 1.5, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      }
    }, root)
    return () => ctx.revert()
  }, [pose, idle])

  return (
    <svg
      ref={root}
      className={`tello tello--${pose} ${className}`}
      viewBox="-30 -40 260 310"
      role="img"
      aria-label={title}
    >
      <defs>
        <clipPath id={`body-${uid}`}>
          <path d="M100 50 C138 50 158 92 158 140 C158 182 134 202 100 202 C66 202 42 182 42 140 C42 92 62 50 100 50 Z" />
        </clipPath>
        <radialGradient id={`glow-${uid}`}>
          <stop offset="0" stopColor="#FFE27A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE27A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      {pose !== 'plane' && <ellipse cx="100" cy="234" rx="40" ry="6" fill={INK} opacity="0.14" />}

      {pose === 'plane' && (
        <g className="t-plane">
          <path d="M-26 214 L236 168 L92 236 Z" fill="#FFFFFF" />
          <path d="M92 236 L236 168 L116 262 Z" fill="#DCE9F3" />
          <path d="M92 236 L116 262 L104 286 Z" fill={LIME} />
          <ellipse cx="100" cy="222" rx="30" ry="4" fill={INK} opacity="0.12" />
        </g>
      )}

      <g className="t-bob">
        {/* legs */}
        <g strokeLinecap="round">
          <path d="M86 196 L84 220" stroke={LEGS} strokeWidth="9" />
          <path d="M114 196 L116 220" stroke={LEGS} strokeWidth="9" />
        </g>
        <ellipse cx="81" cy="224" rx="10" ry="5.5" fill={FEET} />
        <ellipse cx="119" cy="224" rx="10" ry="5.5" fill={FEET} />

        {/* left arm */}
        <g className="t-arm-l">
          <path d={arms.l[0]} stroke={LIMB} strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <circle cx={arms.l[1][0]} cy={arms.l[1][1]} r="7.5" fill={BODY} />
        </g>

        {/* antenna */}
        <g className="t-antenna">
          <path d="M104 54 C101 38 111 32 108 20" stroke={INDIGO} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <circle cx="108" cy="11" r="10.5" fill={pose === 'wave' || pose === 'idea' ? '#4E9A3C' : INDIGO} />
          <circle cx="108" cy="11" r="6.5" fill={INDIGO} />
          <path d="M106 13 a3 3 0 1 1 3.5 -1.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>

        {/* body */}
        <path d="M100 50 C138 50 158 92 158 140 C158 182 134 202 100 202 C66 202 42 182 42 140 C42 92 62 50 100 50 Z" fill={BODY} />
        <g clipPath={`url(#body-${uid})`}>
          <ellipse cx="160" cy="128" rx="26" ry="96" fill={BODY_SHADE} opacity="0.75" />
          <path d="M30 150 Q100 172 170 150 L170 168 Q100 190 30 168 Z" fill={LIME} />
          <path d="M30 164 Q100 186 170 164 L170 168 Q100 190 30 168 Z" fill="#6FAA22" />
        </g>
        <path d="M126 170 L146 198 L136 202 L118 174 Z" fill="#6FAA22" />
        <ellipse cx="66" cy="92" rx="7.5" ry="16" fill="#8FDDF8" opacity="0.85" transform="rotate(-24 66 92)" />

        {/* eyes */}
        <g className="t-eye">
          <circle cx="84" cy="118" r="14" fill="#fff" />
          <g className="t-pupil">
            <circle cx={happy ? 88 : 82} cy={happy ? 121 : 121} r="7.5" fill={INK} />
            <circle cx={happy ? 91 : 85} cy={happy ? 117 : 117} r="2.6" fill="#fff" />
          </g>
        </g>
        <g className="t-eye">
          <circle cx="118" cy="116" r="14" fill="#fff" />
          <g className="t-pupil">
            <circle cx={happy ? 121 : 115} cy="119" r="7.5" fill={INK} />
            <circle cx={happy ? 124 : 118} cy="115" r="2.6" fill="#fff" />
          </g>
        </g>
        {pose === 'sad' && (
          <g stroke={INK} strokeWidth="2.6" strokeLinecap="round">
            <path d="M73 103 L90 97" />
            <path d="M112 95 L128 101" />
          </g>
        )}

        {/* cheeks */}
        <ellipse cx="66" cy="140" rx="7" ry="4" fill="#F7A1C4" />
        <ellipse cx="137" cy="137" rx="7" ry="4" fill="#F7A1C4" />

        {/* mouth */}
        {pose === 'sad' && <path d="M91 149 Q101 139 111 149" stroke={INK} strokeWidth="3.2" fill="none" strokeLinecap="round" />}
        {pose === 'idea' && <ellipse cx="101" cy="145" rx="4.5" ry="5.5" fill={INK} />}
        {pose !== 'sad' && pose !== 'idea' && (
          <path d="M91 140 Q101 152 111 140" stroke={INK} strokeWidth="3.2" fill="none" strokeLinecap="round" />
        )}

        {/* right arm (+ props) */}
        <g className="t-arm-r">
          {pose === 'write' && (
            <g>
              <path d="M92 196 L156 148" stroke={INDIGO} strokeWidth="8" strokeLinecap="round" />
              <path d="M92 196 L84 204 L96 202 Z" fill="#fff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M148 154 L156 148" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
            </g>
          )}
          <path d={arms.r[0]} stroke={LIMB} strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <circle cx={arms.r[1][0]} cy={arms.r[1][1]} r="7.5" fill={BODY} />
        </g>

        {pose === 'idea' && (
          <g className="t-bulb">
            <circle className="t-bulb-glow" cx="170" cy="34" r="44" fill={`url(#glow-${uid})`} opacity="0.55" />
            <g stroke={INK} strokeWidth="3" strokeLinecap="round">
              <path d="M170 -24 L170 -14" />
              <path d="M134 -8 L141 -1" />
              <path d="M206 -8 L199 -1" />
              <path d="M124 30 L134 30" />
              <path d="M206 30 L216 30" />
            </g>
            <path d="M170 0 C188 0 198 14 198 28 C198 40 190 46 186 54 L154 54 C150 46 142 40 142 28 C142 14 152 0 170 0 Z" fill="#FFE27A" stroke={INK} strokeWidth="3" />
            <path d="M160 34 L165 26 L170 36 L175 26 L180 34" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="155" y="55" width="30" height="7" rx="3" fill={INK} />
            <rect x="158" y="64" width="24" height="6" rx="3" fill={INK} />
          </g>
        )}
      </g>
    </svg>
  )
}
