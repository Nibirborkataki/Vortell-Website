import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/gsap'

/**
 * Particle spiral galaxy in the Vortell palette.
 * variant 'dark'  : additive glow on Night Ink (hero)
 * variant 'light' : soft ink-dust on Story Paper (end card)
 * center          : [x, y] position of the galaxy core as a fraction of the canvas
 * apiRef          : receives { setProgress(p) } so scroll can dive the camera in
 */
const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float r = length(p.xz);
    float a = atan(p.z, p.x) + uTime * (0.32 / (r + 0.55));
    p.x = cos(a) * r;
    p.z = sin(a) * r;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mv.z);
    vColor = aColor;
    vAlpha = smoothstep(4.4, 1.2, r);
  }
`

const FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float s = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, s * uOpacity * (0.35 + 0.65 * vAlpha));
  }
`

function glowTexture(color) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grd.addColorStop(0, color)
  grd.addColorStop(0.35, color.replace('1)', '0.35)'))
  grd.addColorStop(1, color.replace('1)', '0)'))
  g.fillStyle = grd
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

export default function Galaxy({ variant = 'dark', center = [0.5, 0.5], mobileCenter, className = '', apiRef }) {
  const wrap = useRef(null)
  const centerRef = useRef({ center, mobileCenter })
  useEffect(() => {
    centerRef.current = { center, mobileCenter }
  })

  useEffect(() => {
    const el = wrap.current
    const dark = variant === 'dark'
    const small = window.innerWidth < 768
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true })
    } catch {
      return // no WebGL: the section's CSS background still reads well
    }
    const pr = Math.min(window.devicePixelRatio, 1.75)
    renderer.setPixelRatio(pr)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100)
    const baseZ = dark ? 4.2 : 3.4
    const baseY = dark ? 6.6 : 7.2
    camera.position.set(0, baseY, baseZ)
    camera.lookAt(0, 0, 0)

    const group = new THREE.Group()
    group.rotation.z = dark ? -0.35 : 0.2
    scene.add(group)

    // ---- particles
    const count = (dark ? 16000 : 9000) * (small ? 0.5 : 1)
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const scl = new Float32Array(count)
    const palette = dark
      ? [new THREE.Color('#f4ffe0'), new THREE.Color('#a6e04a'), new THREE.Color('#2DB38C'), new THREE.Color('#10A9E3'), new THREE.Color('#1d8fe0'), new THREE.Color('#5a58e8')]
      : [new THREE.Color('#2DB38C'), new THREE.Color('#2DB38C'), new THREE.Color('#10A9E3'), new THREE.Color('#10A9E3'), new THREE.Color('#3d3cc2'), new THREE.Color('#5250d6')]
    const tmp = new THREE.Color()
    const arms = 2
    for (let i = 0; i < count; i++) {
      const t = Math.pow(Math.random(), dark ? 0.9 : 0.7)
      const r = 0.12 + t * 4.0
      const arm = i % arms
      const spin = r * 1.9
      const spread = (0.06 + t * 0.22) * (Math.random() < 0.08 ? 3 : 1)
      const angle = (arm / arms) * Math.PI * 2 + spin
      const rx = (Math.random() - 0.5) * 2 * spread
      const rz = (Math.random() - 0.5) * 2 * spread
      const ry = (Math.random() - 0.5) * 0.18 * (1 - t)
      pos[i * 3] = Math.cos(angle) * r + rx
      pos[i * 3 + 1] = ry
      pos[i * 3 + 2] = Math.sin(angle) * r + rz
      const f = Math.min(0.999, (dark ? Math.pow(t, 0.62) : t) * (palette.length - 1))
      const k = Math.floor(f)
      tmp.copy(palette[k]).lerp(palette[k + 1], f - k).convertLinearToSRGB()
      col[i * 3] = tmp.r
      col[i * 3 + 1] = tmp.g
      col[i * 3 + 2] = tmp.b
      scl[i] = 0.4 + Math.random() * (dark ? 1.1 : 0.9)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scl, 1))
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: dark ? 30 : 24 },
        uPixelRatio: { value: pr },
        uOpacity: { value: dark ? 0.62 : 0.5 },
      },
    })
    const points = new THREE.Points(geo, mat)
    group.add(points)

    // ---- faint orbit rings
    const ringMat = new THREE.LineBasicMaterial({ color: dark ? 0x8a93ff : 0x2d2cab, transparent: true, opacity: dark ? 0.14 : 0.06 })
    const rings = [1.7, 2.6, 3.6].map((rad) => {
      const pts = []
      for (let i = 0; i <= 128; i++) pts.push(new THREE.Vector3(Math.cos((i / 128) * Math.PI * 2) * rad, 0, Math.sin((i / 128) * Math.PI * 2) * rad))
      const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat)
      group.add(line)
      return line
    })

    // ---- core glow
    let glow
    if (dark) {
      const tex = glowTexture('rgba(232,255,190,1)')
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.75 }))
      glow.scale.set(2.6, 2.6, 1)
      group.add(glow)
    }

    // ---- sizing (core can sit off-centre)
    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      const { center: c, mobileCenter: mc } = centerRef.current
      const cc = w < 900 && mc ? mc : c
      camera.setViewOffset(w, h, -(cc[0] - 0.5) * w, -(cc[1] - 0.5) * h, w, h)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // ---- interaction
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let progress = 0
    if (apiRef) apiRef.current = { setProgress: (p) => { progress = p } }

    // ---- loop (paused when off-screen)
    const reduced = prefersReducedMotion()
    let visible = true
    let raf = 0
    let last = performance.now()
    let time = 0
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      time += dt * (reduced ? 0 : 1) * (1 + progress * 3)
      mat.uniforms.uTime.value = time
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      group.rotation.x = mouse.y * 0.12
      group.rotation.y = mouse.x * 0.18 + time * 0.02
      rings.forEach((r, i) => { r.rotation.y = time * (0.03 + i * 0.01) })
      camera.position.z = baseZ - progress * 1.5
      camera.position.y = baseY - progress * 3.2
      camera.lookAt(0, 0, 0)
      if (glow) glow.material.opacity = 0.6 + Math.sin(time * 1.4) * 0.12
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(tick)

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { rootMargin: '100px' })
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      geo.dispose()
      mat.dispose()
      ringMat.dispose()
      rings.forEach((r) => r.geometry.dispose())
      if (glow) { glow.material.map.dispose(); glow.material.dispose() }
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [variant, apiRef])

  return <div ref={wrap} className={`galaxy ${className}`} aria-hidden="true" />
}
