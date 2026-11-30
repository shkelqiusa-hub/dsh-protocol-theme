// Generates the "silk wave" hero artwork (pure SVG, no raster, no network).
// Usage: node scripts/wave.mjs > src/wave.svg
const W = 1600, H = 1000, N = 90
const lerp = (a, b, t) => a + (b - a) * t
const f = v => v.toFixed(1)
let paths = ''
for (let i = 0; i < N; i++) {
  const t = i / (N - 1)
  // ribbon: starts low-left, crests upper-middle, exits right; a fold makes strands cross
  const fold = Math.sin(t * Math.PI)            // 0..1..0 across the ribbon width
  const x0 = -120,           y0 = lerp(980, 720, t)
  const c1x = lerp(340, 620, t), c1y = lerp(900, 430, t) - fold * 90
  const c2x = lerp(900, 640, t), c2y = lerp(60, 420, t) + fold * 70
  const x1 = W + 160,        y1 = lerp(330, 60, t) + Math.sin(t * Math.PI * 2) * 45
  const op = (0.10 + 0.55 * Math.pow(fold, 1.6)).toFixed(3)
  paths += `<path d="M${f(x0)} ${f(y0)}C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(x1)} ${f(y1)}" stroke-opacity="${op}"/>`
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="s" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#9fb4d9" stop-opacity="0"/>
<stop offset=".35" stop-color="#9fb4d9" stop-opacity=".55"/>
<stop offset=".58" stop-color="#e6eeff" stop-opacity="1"/>
<stop offset=".8" stop-color="#7f97c4" stop-opacity=".5"/>
<stop offset="1" stop-color="#7f97c4" stop-opacity="0"/>
</linearGradient>
<radialGradient id="g" cx=".58" cy=".38" r=".55">
<stop offset="0" stop-color="#3c5a8c" stop-opacity=".55"/>
<stop offset=".45" stop-color="#22324f" stop-opacity=".28"/>
<stop offset="1" stop-color="#0b0c0f" stop-opacity="0"/>
</radialGradient>
<filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<g fill="none" stroke="url(#s)" stroke-width="7" filter="url(#b)" opacity=".35">${paths}</g>
<g fill="none" stroke="url(#s)" stroke-width=".8">${paths}</g>
</svg>`
process.stdout.write(svg)
