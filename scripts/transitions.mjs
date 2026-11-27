import { chromium } from 'playwright-core'
const out = process.env.SHOTS
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
await page.goto('http://localhost:5179/', { waitUntil: 'networkidle' })
await page.waitForTimeout(4800)
async function run(label, name, times) {
  await page.click(`.pill-nav__links >> text=${label}`)
  let t0 = 0
  for (const t of times) {
    await page.waitForTimeout(t - t0)
    t0 = t
    await page.screenshot({ path: `${out}/${name}-${t}.png` })
  }
  console.log(name, page.url())
}
await run('Experience', 'vortex', [500, 1300, 2300, 3600])
await page.evaluate(() => window.scrollTo(0, 1400))
await page.waitForTimeout(1500)
await run('Contact', 'turn', [400, 800, 2000])
await run('About', 'spark', [500, 1000, 1700, 2600])
await run('Gallery', 'spark2', [2600])
await run('Services', 'vortex2', [3600])
console.log(JSON.stringify(errors))
await browser.close()
