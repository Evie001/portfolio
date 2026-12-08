// Turns screenshots in source-images/<project-slug>/ into optimized WebP files
// in public/projects/<project-slug>/. Run with: npm run images
//
// Each image gets two sizes: <name>.webp (up to 1400px wide) and <name>-sm.webp (700px).
// Desktop screenshots taller than 16:10 are cropped from the top so cards line up.
// Files whose name contains "portrait" are kept at their own shape.
import { readdir, mkdir } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const SRC = 'source-images'
const OUT = 'public/projects'

for (const slug of await readdir(SRC)) {
  const dir = join(SRC, slug)
  await mkdir(join(OUT, slug), { recursive: true })
  for (const file of await readdir(dir)) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue
    const { name } = parse(file)
    const img = sharp(join(dir, file))
    const { width = 0, height = 0 } = await img.metadata()
    const isPhone = name.includes('portrait')
    const maxH = Math.round(width / 1.6)
    const base = !isPhone && height > maxH
      ? img.extract({ left: 0, top: 0, width, height: maxH })
      : img
    for (const [suffix, w] of [['', isPhone ? 520 : 1400], ['-sm', isPhone ? 300 : 700]]) {
      await base.clone()
        .resize({ width: Math.min(w, width), withoutEnlargement: true })
        .webp({ quality: 74 })
        .toFile(join(OUT, slug, `${name}${suffix}.webp`))
    }
    console.log(`${slug}/${name}`)
  }
}
