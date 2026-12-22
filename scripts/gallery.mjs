// Optimise gallery photos.
//   1. Put the original photos in gallery-raw/ (optional subfolders = filter categories,
//      e.g. gallery-raw/Events/IMG_01.jpg).
//   2. Run: npm run gallery
// Writes public/gallery/{full,thumb}/*.webp and src/data/gallery.json (read by the Gallery page).
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const RAW = 'gallery-raw'
const OUT = 'public/gallery'
const MANIFEST = 'src/data/gallery.json'
const EXT = /\.(jpe?g|png|webp|avif|tiff?|gif|heic|heif)$/i

const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const titleOf = (file) => {
  const base = path.parse(file).name.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  // camera-style names (IMG 2034, DSC0001, WhatsApp Image …) make poor captions
  return /^(img|dsc|dscn|pxl|whatsapp|image|photo|screenshot)\b|^\d+$/i.test(base) ? '' : base.replace(/^\w/, (c) => c.toUpperCase())
}

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) return walk(p)
    return EXT.test(d.name) && !d.name.startsWith('.') ? [p] : []
  }).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}

const files = walk(RAW)
if (!files.length) {
  console.log(`No photos found in ${RAW}/. Add images there and run again.`)
  process.exit(0)
}

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(`${OUT}/full`, { recursive: true })
fs.mkdirSync(`${OUT}/thumb`, { recursive: true })

const items = []
const used = new Set()
for (const file of files) {
  const rel = path.relative(RAW, file)
  const folder = path.dirname(rel)
  const category = folder === '.' ? '' : folder.split(path.sep)[0]
  let id = slug(path.parse(rel).name) || 'photo'
  if (category) id = `${slug(category)}-${id}`
  while (used.has(id)) id += '-x'
  used.add(id)
  try {
    const img = sharp(file, { failOn: 'none' }).rotate() // respect camera orientation
    const full = await img.clone().resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 }).toFile(`${OUT}/full/${id}.webp`)
    await img.clone().resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 74 }).toFile(`${OUT}/thumb/${id}.webp`)
    items.push({ id, title: titleOf(rel), category, width: full.width, height: full.height })
    console.log(`✓ ${rel}  →  ${id}.webp (${full.width}×${full.height})`)
  } catch (e) {
    console.warn(`✗ skipped ${rel}: ${e.message}`)
  }
}

// keep hand-written titles from a previous run
const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : []
const oldTitles = Object.fromEntries(old.map((o) => [o.id, o.title]))
for (const it of items) if (oldTitles[it.id]) it.title = oldTitles[it.id]

fs.writeFileSync(MANIFEST, JSON.stringify(items, null, 2) + '\n')
console.log(`\n${items.length} photos written to ${OUT}/ and ${MANIFEST}`)
