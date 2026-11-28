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
