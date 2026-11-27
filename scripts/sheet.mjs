// node scripts/sheet.mjs <path> <WxH> <name>  -> scrolls the whole page, writes a contact sheet
import { chromium } from 'playwright-core'
import sharp from 'sharp'
const [, , path, size, name] = process.argv
const [w, h] = size.split('x').map(Number)
const out = process.env.SHOTS
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: w < 800, hasTouch: w < 800 })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
await page.goto(`http://localhost:5179${path}`, { waitUntil: 'networkidle' })
await page.waitForTimeout(4800)
const total = await page.evaluate(() => document.documentElement.scrollHeight)
const bufs = []
for (let y = 0; y < total - h / 2; y += Math.round(h * 0.85)) {
  await page.evaluate((y) => window.scrollTo(0, y), y)
  await page.waitForTimeout(1300)
  bufs.push(await page.screenshot())
}
// horizontal overflow check
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
const tw = w > 800 ? 480 : 260
const imgs = await Promise.all(bufs.map((b) => sharp(b).resize({ width: tw }).toBuffer()))
const th = Math.round((h * tw) / w)
const cols = w > 800 ? 4 : 6
const rows = Math.ceil(imgs.length / cols)
await sharp({ create: { width: cols * (tw + 8), height: rows * (th + 8), channels: 3, background: '#777' } })
  .composite(imgs.map((b, i) => ({ input: b, left: (i % cols) * (tw + 8), top: Math.floor(i / cols) * (th + 8) })))
  .png().toFile(`${out}/${name}.png`)
console.log(JSON.stringify({ name, total, frames: imgs.length, overflow, errors: errors.slice(0, 5) }))
await browser.close()
