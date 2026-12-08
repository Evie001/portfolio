// Builds public/og-image.jpg (1200x630), the picture shown when the site is
// shared in chats and social posts. Run with: npm run og
import sharp from 'sharp'

const W = 1200, H = 630
const shots = [
  ['public/projects/games/lantern-hollow-combat.webp', 500, 650, 60, -4],
  ['public/projects/rabat-websites/brahim-agha.webp', 460, 700, 300, 3],
]
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="g" cx="75%" cy="50%" r="60%"><stop offset="0" stop-color="#ffb547" stop-opacity=".28"/><stop offset="1" stop-color="#0b0d12" stop-opacity="0"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="#0b0d12"/><rect width="100%" height="100%" fill="url(#g)"/>
</svg>`)
const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <text x="64" y="120" font-family="Space Grotesk, DejaVu Sans, sans-serif" font-size="30" font-weight="600" fill="#ffb547">Anass H.</text>
  <text font-family="Space Grotesk, DejaVu Sans, sans-serif" font-size="58" font-weight="700" fill="#eef0f4">
    <tspan x="64" y="230">I turn messy</tspan><tspan x="64" y="298">problems into</tspan><tspan x="64" y="366">software people</tspan><tspan x="64" y="434">can use.</tspan>
  </text>
  <text x="64" y="540" font-family="Inter, DejaVu Sans, sans-serif" font-size="24" fill="#a3aabb">Websites · Web apps · Games · ML</text>
</svg>`)
const layers = []
for (const [file, w, left, top, angle] of shots) {
  const img = await sharp(file).resize({ width: w }).rotate(angle, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
  layers.push({ input: img, left, top })
}
await sharp(bg).composite([...layers, { input: text }]).jpeg({ quality: 82 }).toFile('public/og-image.jpg')
console.log('public/og-image.jpg')
