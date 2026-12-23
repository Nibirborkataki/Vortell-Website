// Optimise gallery photos.
//   1. Put the original photos in gallery-raw/ (optional subfolders = filter categories,
//      e.g. gallery-raw/Events/IMG_01.jpg). Videos (.mp4/.webm) work too: an image with the
//      same name next to a video (reel.mp4 + reel.jpg) is used as its cover.
//   2. Run: npm run gallery
// Writes public/gallery/{full,thumb}/*.webp and src/data/gallery.json (read by the Gallery page).
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const RAW = 'gallery-raw'
const OUT = 'public/gallery'
const MANIFEST = 'src/data/gallery.json'
const EXT = /\.(jpe?g|png|webp|avif|tiff?|gif|heic|heif)$/i
const VIDEO = /\.(mp4|webm|m4v)$/i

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
    return (EXT.test(d.name) || VIDEO.test(d.name)) && !d.name.startsWith('.') ? [p] : []
  }).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}

const all = walk(RAW)
const stem = (f) => f.replace(/\.[^.]+$/, '')
const videoStems = new Set(all.filter((f) => VIDEO.test(f)).map(stem))
// a cover image belongs to its video, it is not a photo of its own
const files = all.filter((f) => VIDEO.test(f) || !videoStems.has(stem(f)))
if (!files.length) {
  console.log(`No photos found in ${RAW}/. Add images there and run again.`)
  process.exit(0)
}

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(`${OUT}/full`, { recursive: true })
fs.mkdirSync(`${OUT}/thumb`, { recursive: true })
fs.mkdirSync(`${OUT}/video`, { recursive: true })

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
    if (VIDEO.test(file)) {
      const ext = path.extname(file).toLowerCase()
      fs.copyFileSync(file, `${OUT}/video/${id}${ext}`)
      const cover = all.find((f) => f !== file && stem(f) === stem(file) && EXT.test(f))
      let width = 9, height = 16
      if (cover) {
        const c = sharp(cover, { failOn: 'none' }).rotate()
        const full = await c.clone().resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}/full/${id}.webp`)
        await c.clone().resize({ width: 900, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${OUT}/thumb/${id}.webp`)
        width = full.width; height = full.height
      } else console.warn(`! ${rel}: no cover image found (add ${path.basename(stem(file))}.jpg next to it)`)
      items.push({ id, type: 'video', video: `${id}${ext}`, poster: !!cover, title: titleOf(rel), category, width, height })
      console.log(`✓ ${rel}  →  video/${id}${ext}`)
      continue
    }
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

// mix categories (round-robin) so the "All" view is not grouped by folder
const groups = new Map()
for (const it of items) groups.set(it.category, [...(groups.get(it.category) || []), it])
const mixed = []
const lists = [...groups.values()]
for (let i = 0; mixed.length < items.length; i++) for (const l of lists) if (l[i]) mixed.push(l[i])

fs.writeFileSync(MANIFEST, JSON.stringify(mixed, null, 2) + '\n')
console.log(`\n${items.length} photos written to ${OUT}/ and ${MANIFEST}`)
