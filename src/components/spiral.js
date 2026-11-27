// Builds three interleaved Archimedean spiral arms (lime / cyan / indigo)
// in a -1000..1000 viewBox, used by the Vortex Portal transition.
export function spiralPaths(turns = 7, step = 0.07) {
  const R = 1060
  const a = R / (2 * Math.PI * turns)
  const band = (2 * Math.PI * a) / 3
  const max = turns * 2 * Math.PI
  const arms = [0, 1, 2].map((k) => {
    const off = (k * 2 * Math.PI) / 3
    let d = ''
    for (let t = 0; t <= max; t += step) {
      const r = a * t
      const x = r * Math.cos(t + off)
      const y = r * Math.sin(t + off)
      d += (t === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
    }
    return d
  })
  return { arms, band: band + 1.5 }
}
