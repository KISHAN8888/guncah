// Crops the supplied logo and product artwork from ../pharma_company_details into src/assets. Run: npm run images
import sharp from 'sharp'
import path from 'node:path'
import {mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, '..', 'pharma_company_details')
const out = path.join(root, 'src', 'assets')
const w = 'WhatsApp Image 2026-11-27 at '

// [source file, output path, crop {left, top, width, height}]
const jobs = [
  ['image.png', 'brand/logo.png', {left: 178, top: 14, width: 129, height: 168}],
  [`${w}10.17.20 AM (1).jpeg`, 'products/vecrat.jpg', {left: 0, top: 326, width: 338, height: 200}],
  [`${w}10.17.20 AM (2).jpeg`, 'products/vaeto-mr.jpg', {left: 301, top: 204, width: 478, height: 209}],
  [`${w}10.17.22 AM.jpeg`, 'products/vaptein.jpg', {left: 0, top: 356, width: 540, height: 358}],
  [`${w}10.17.23 AM.jpeg`, 'products/vacomide.jpg', {left: 0, top: 416, width: 540, height: 238}],
  [`${w}10.17.25 AM.jpeg`, 'products/vatrip-pg.jpg', {left: 0, top: 356, width: 540, height: 358}],
]

for (const [file, dest, region] of jobs) {
  const target = path.join(out, dest)
  await mkdir(path.dirname(target), {recursive: true})
  await sharp(path.join(src, file)).extract(region).toFile(target)
  console.log('wrote', dest)
}

// 1200x630 social share image
const logo = await sharp(path.join(out, 'brand/logo.png')).resize({height: 280}).toBuffer()
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#faf7f3"/>
  <path d="M0 470 C 300 360, 620 560, 1200 400 L1200 630 L0 630 Z" fill="#d99428"/>
  <path d="M0 510 C 320 420, 640 590, 1200 460 L1200 630 L0 630 Z" fill="#b8321f"/>
  <path d="M0 560 C 340 490, 660 610, 1200 520 L1200 630 L0 630 Z" fill="#7a171d"/>
  <rect x="90" y="90" width="260" height="320" rx="28" fill="#fff"/>
  <text x="420" y="220" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#401317">VMJ Pharmaceuticals</text>
  <text x="420" y="290" font-family="Georgia, serif" font-size="38" fill="#7a171d">A focused pharmaceutical portfolio</text>
</svg>`
await sharp(Buffer.from(svg)).composite([{input: logo, left: 120, top: 100}]).png().toFile(path.join(root, 'public', 'og.png'))
console.log('wrote public/og.png')
