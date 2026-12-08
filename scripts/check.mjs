// Browser checks for the built site. Start `npm run preview` first, then run
// `npm run check`. Uses an installed Chrome (set CHROME_PATH if it lives elsewhere).
// Screenshots are saved in check-output/.
import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const URL = process.env.SITE_URL ?? 'http://localhost:4173/'
const exe = process.env.CHROME_PATH ?? '/usr/bin/google-chrome'
await mkdir('check-output', { recursive: true })
const fails = []
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) fails.push(msg) }

async function run(name, { args = [], viewport, reducedMotion = 'no-preference', isMobile = false }, fn) {
  const browser = await chromium.launch({ executablePath: exe, args })
  const ctx = await browser.newContext({ viewport, reducedMotion, isMobile, hasTouch: isMobile, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await fn(page)
  ok(errors.length === 0, `${name}: no console errors ${errors.join(' | ')}`)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  ok(overflow <= 0, `${name}: no sideways scroll (overflow ${overflow}px)`)
  await browser.close()
}

const gl = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']

await run('desktop', { args: gl, viewport: { width: 1440, height: 900 } }, async (page) => {
  ok(await page.getByRole('link', { name: 'View my work' }).isVisible(), 'desktop: "View my work" visible in first screen')
  ok(await page.locator('.cta').getByRole('link', { name: 'Let’s talk' }).isVisible(), 'desktop: "Let’s talk" visible')
  await page.waitForSelector('.hero-gallery.is-live', { timeout: 15000 }).catch(() => {})
  ok(await page.$('.hero-gallery.is-live canvas') !== null, 'desktop: 3D gallery rendered')
  await page.mouse.move(1200, 300)
  await page.waitForTimeout(800)
  await page.screenshot({ path: 'check-output/desktop-hero.png' })
  await page.screenshot({ path: 'check-output/desktop-full.png', fullPage: true })
  const missing = await page.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href').slice(1))
    .filter((h) => h && !h.startsWith('case-') && !document.getElementById(h)))
  ok(missing.length === 0, `desktop: section links resolve ${missing.join(', ')}`)
  const hrefs = await page.$$eval('.feat h3 a', (as) => as.map((a) => a.getAttribute('href')))
  for (const href of hrefs) {
    await page.click(`.feat h3 a[href="${href}"]`)
    await page.waitForSelector('#case-title')
    const h1 = await page.textContent('#case-title')
    ok(!!h1 && (await page.title()).startsWith(h1), `case ${href}: opens with title "${h1}"`)
    for (const img of await page.$$('img')) await img.scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    const bad = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.naturalWidth).map((i) => i.src))
    ok(bad.length === 0, `case ${href}: all images load ${bad.join(', ')}`)
    await page.screenshot({ path: `check-output/case-${href.slice(6)}.png`, fullPage: true })
    await page.click('a.back')
    await page.waitForSelector('#work')
    await page.waitForTimeout(300)
  }
  ok(await page.evaluate(() => location.hash === '#work' && Math.abs(document.getElementById('work').getBoundingClientRect().top) < 120), 'back link returns to the work section')
  await page.goto(URL)
  await page.keyboard.press('Tab')
  ok(await page.evaluate(() => document.activeElement?.className === 'skip'), 'keyboard: first Tab lands on "Skip to content"')
  for (const img of await page.$$('img')) await img.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.naturalWidth).map((i) => i.src))
  ok(broken.length === 0, `home: all images load ${broken.join(', ')}`)
  if (await page.$('.filters button')) {
    await page.click('.filters button:nth-child(2)')
    const shown = await page.$$eval('.grid .card', (c) => c.length)
    ok(shown >= 1, `archive filter shows ${shown} project(s)`)
  }
})

await run('phone', { args: gl, viewport: { width: 390, height: 844 }, isMobile: true }, async (page) => {
  await page.waitForTimeout(1200)
  ok(await page.$('.scene canvas') === null, 'phone: 3D skipped, static gallery used')
  ok(await page.isVisible('.static-gallery img'), 'phone: static gallery shows project images')
  await page.screenshot({ path: 'check-output/phone-hero.png' })
  await page.screenshot({ path: 'check-output/phone-full.png', fullPage: true })
  await page.click('.feat h3 a >> nth=0')
  await page.waitForSelector('#case-title')
  await page.screenshot({ path: 'check-output/phone-case.png', fullPage: true })
})

await run('reduced motion', { args: gl, viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }, async (page) => {
  await page.waitForTimeout(1200)
  ok(await page.$('.scene canvas') === null, 'reduced motion: static gallery, no animation')
  await page.screenshot({ path: 'check-output/reduced-motion.png' })
})

await run('no WebGL', { args: ['--disable-webgl', '--disable-3d-apis'], viewport: { width: 1280, height: 800 } }, async (page) => {
  await page.waitForTimeout(1200)
  ok(await page.$('.scene canvas') === null && await page.isVisible('.static-gallery img'), 'no WebGL: static gallery shown')
})

console.log(fails.length ? `\n${fails.length} check(s) failed` : '\nAll checks passed')
process.exit(fails.length ? 1 : 0)
