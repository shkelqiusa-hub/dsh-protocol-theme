// Baut lib/client.js aus src/ (CSS, Tokens, Seidenwelle, Inter-Schrift werden inline eingebettet).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
// Windows: .pathname liefert '/C:/...' -> fileURLToPath macht daraus 'C:\...'
const root = fileURLToPath(new URL('..', import.meta.url))
const read = (p, enc = 'utf8') => readFileSync(root + p, enc)

// Die Welle kommt fertig animiert aus src/wave-animiert.svg (SMIL, 36 s Loop).
const wave = readFileSync(root + 'src/wave-animiert.svg', 'utf8')
const waveUri = 'data:image/svg+xml;base64,' + Buffer.from(wave).toString('base64')
const fontUri = 'data:font/woff2;base64,' + readFileSync(root + 'assets/inter-latin-wght-normal.woff2').toString('base64')

const css = read('src/theme.css')
  .replace('__WAVE_SVG__', waveUri)
  .replace('__INTER_WOFF2__', fontUri)
const tokens = JSON.parse(read('src/tokens.json'))
const client = read('src/client.template.js')
  .replace('/*__THEME_CSS__*/', () => JSON.stringify(css))
  .replace('/*__TOKENS__*/', () => JSON.stringify(tokens, null, 2).replace(/\n/g, '\n    '))
mkdirSync(root + 'lib', { recursive: true })
writeFileSync(root + 'lib/client.js', client)
console.log('lib/client.js', (client.length / 1024).toFixed(1) + ' KB')
