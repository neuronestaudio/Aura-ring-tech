import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const SHOTS = [
  { p: 0.0, name: '0-intro' },
  { p: 0.05, name: '1-meet-aura' },
  { p: 0.16, name: '2-form' },
  { p: 0.28, name: '3-inside' },
  { p: 0.4, name: '4-measuring' },
  { p: 0.52, name: '5-readiness' },
  { p: 0.64, name: '6-sleep' },
  { p: 0.76, name: '7-endurance' },
  { p: 0.88, name: '8-hub' },
  { p: 0.99, name: '9-outro' },
]
mkdirSync('.tmp-shots', { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5179/', { waitUntil: 'networkidle' })
await page.waitForTimeout(8000) // let 240 frames preload + decode

for (const s of SHOTS) {
  await page.evaluate((p) => {
    const max = document.body.scrollHeight - window.innerHeight
    window.scrollTo(0, p * max)
  }, s.p)
  await page.waitForTimeout(1300)
  await page.screenshot({ path: `.tmp-shots/${s.name}.png` })
  console.log('captured', s.name, '@', s.p)
}
await browser.close()
console.log('done')
