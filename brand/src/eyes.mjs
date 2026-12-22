// Closed-eye drawings for the three styles, like the face charts makeup artists plan a look on.
// Skin and pigment colours are fixed: they show makeup, not the brand palette.

const LASH = { p0: [58, 212], p1: [190, 300], p2: [342, 196] }
const point = (t) => [0, 1].map((i) => (1 - t) ** 2 * LASH.p0[i] + 2 * (1 - t) * t * LASH.p1[i] + t * t * LASH.p2[i])

/** Lashes along the lid line, fanning outwards; each is a thin tapered shape. */
function lashes({ count, length, width, from = 0.08, color }) {
  let out = ''
  for (let i = 0; i < count; i++) {
    const t = from + ((0.99 - from) * i) / (count - 1)
    const [x, y] = point(t)
    const angle = Math.PI / 2 + 0.55 - 1.25 * t
    const l = length * (0.55 + 0.6 * t) * (i % 2 ? 0.86 : 1)
    const tip = [x + Math.cos(angle) * l, y + Math.sin(angle) * l]
    const bend = [x + Math.cos(angle + 0.32) * l * 0.55, y + Math.sin(angle + 0.32) * l * 0.55]
    const f = (n) => n.toFixed(1)
    out += `<path d="M${f(x - width)} ${f(y)}Q${f(bend[0])} ${f(bend[1])} ${f(tip[0])} ${f(tip[1])}Q${f(bend[0] + width)} ${f(bend[1])} ${f(x + width)} ${f(y)}Z" fill="${color}"/>`
  }
  return out
}

const LID = 'M58 212C96 132 262 104 342 196Q190 300 58 212Z'
const CREASE = 'M62 190C112 118 262 100 346 180'
const BROW = 'M46 108C110 56 214 40 292 62C326 72 350 90 366 112C334 92 300 82 262 80C190 74 112 88 50 124Z'

const frame = (id, label, skin, body, defs = '') => `<svg viewBox="0 0 400 360" role="img" aria-label="${label}">
<defs>
<radialGradient id="${id}-skin" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/></radialGradient>
<filter id="${id}-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="${id}-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
<clipPath id="${id}-clip"><path d="${LID}"/></clipPath>
${defs}
</defs>
<rect width="400" height="360" fill="url(#${id}-skin)"/>
${body}
</svg>`

export const EYES = {
  natural: frame(
    'e1', 'طرح چشم بسته با آرایش لایت و نچرال', ['#EBCDB6', '#DDB79C'],
    `<path d="${LID}" fill="#D9A58C" opacity=".6" filter="url(#e1-soft)"/>
<path d="M110 190C150 156 236 150 280 184Q190 236 110 190Z" fill="#FBE9DA" opacity=".75" filter="url(#e1-soft)"/>
<path d="${CREASE}" fill="none" stroke="#B07E66" stroke-width="2" opacity=".7"/>
<path d="${BROW}" fill="#7A5543" opacity=".62" filter="url(#e1-blur)"/>
${lashes({ count: 19, length: 26, width: 1.1, color: '#5A3D31' })}
<path d="M58 212Q190 300 342 196" fill="none" stroke="#6E4A3B" stroke-width="2.6" stroke-linecap="round"/>`,
  ),
  glam: frame(
    'e2', 'طرح چشم بسته با آرایش مجلسی', ['#E3BFA4', '#CC9E80'],
    `<path d="M44 208C70 96 290 62 384 156Q300 236 200 258Q96 256 44 208Z" fill="#7A4A38" opacity=".62" filter="url(#e2-soft)"/>
<g clip-path="url(#e2-clip)"><path d="${LID}" fill="url(#e2-lid)"/><ellipse cx="172" cy="196" rx="78" ry="34" fill="#F6E0B4" opacity=".75" filter="url(#e2-soft)"/></g>
<path d="${CREASE}" fill="none" stroke="#4A2A20" stroke-width="7" opacity=".5" filter="url(#e2-blur)"/>
<path d="${BROW}" fill="#4B3024" opacity=".86" filter="url(#e2-b)"/>
${lashes({ count: 27, length: 46, width: 1.7, color: '#1B1210' })}
<path d="M58 211Q190 292 336 194Q362 176 386 146Q372 192 342 210Q190 318 58 212Z" fill="#1B1210"/>`,
    `<linearGradient id="e2-lid"><stop offset="0" stop-color="#E8C894"/><stop offset=".55" stop-color="#C49360"/><stop offset="1" stop-color="#5E3427"/></linearGradient>
<filter id="e2-b"><feGaussianBlur stdDeviation="1.4"/></filter>`,
  ),
  editorial: frame(
    'e3', 'طرح چشم بسته با آرایش فشن و هنری', ['#E6C6B0', '#D2A78C'],
    `<path d="M58 212C70 120 200 62 378 78C372 122 362 162 342 196Q190 300 58 212Z" fill="#1F3FA8"/>
<path d="M58 212C96 132 262 104 342 196Q190 300 58 212Z" fill="#E4472B"/>
<path d="M74 150C140 66 240 38 356 50" fill="none" stroke="#17120F" stroke-width="5" stroke-linecap="round"/>
<path d="M58 212Q190 300 342 196" fill="none" stroke="#17120F" stroke-width="5" stroke-linecap="round"/>
<circle cx="112" cy="276" r="7" fill="#17120F"/><circle cx="196" cy="296" r="7" fill="#17120F"/><circle cx="280" cy="276" r="7" fill="#17120F"/>`,
  ),
}
