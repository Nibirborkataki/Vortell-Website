// usage: node scripts/shoot.mjs <path> <w>x<h> <outPrefix> <scrollY,...|"vh:0,1.5,...">
import { chromium } from 'playwright-core'
const [, , path = '/', size = '1440x900', out = 'shot', stops = '0'] = process.argv
const [w, h] = size.split('x').map(Number)
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 800, hasTouch: w < 800 })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(`http://localhost:5179${path}`, { waitUntil: 'networkidle' })
await page.waitForTimeout(4800)
const total = await page.evaluate(() => document.documentElement.scrollHeight)
const list = stops.startsWith('vh:') ? stops.slice(3).split(',').map((v) => Math.round(parseFloat(v) * h)) : stops.split(',').map(Number)
for (const y of list) {
  await page.evaluate((y) => window.scrollTo(0, y), y)
  await page.waitForTimeout(1600)
  await page.screenshot({ path: `${process.env.SHOTS}/${out}-${String(y).padStart(5, '0')}.png` })
}
console.log(JSON.stringify({ total, errors: errors.slice(0, 10) }))
await browser.close()
