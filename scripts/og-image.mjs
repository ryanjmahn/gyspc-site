/**
 * Renders the Open Graph image (1200×630), Apple touch icon (180×180) and favicon (96×96) to /public
 * from the logo and the hero headline. Re-run after changing either one:
 *   node scripts/og-image.mjs
 */
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'

const read = (path, encoding) => readFileSync(new URL(`../${path}`, import.meta.url), encoding)
const site = read('src/content/site.ts', 'utf8')
const pick = (key) => site.match(new RegExp(`${key}: '([^']+)'`))[1]
const font = (file) => `url(data:font/woff2;base64,${read(`public/fonts/${file}`, 'base64')})`
const logo = `data:image/jpeg;base64,${read('public/logos/gyspc.jpg', 'base64')}`

const og = `<!doctype html><style>
  @font-face { font-family: Sans; font-weight: 100 900; src: ${font('hanken-grotesk-latin.woff2')}; }
  @font-face { font-family: Serif; src: ${font('rufina-latin-400.woff2')}; }
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 64px 72px; background: #10236b;
         color: #fff; font-family: Sans; display: flex; flex-direction: column; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 24px; font-size: 52px; font-weight: 600; letter-spacing: -.04em; }
  .brand img { width: 110px; border-radius: 50%; }
  h1 { margin: 0; font-weight: 500; font-size: 92px; line-height: 1.05; letter-spacing: -.045em; }
  .s { color: #b9c5f2; text-decoration: line-through #ff4356 7px; }
  .i { font-family: Serif; font-weight: 400; font-size: 96px; letter-spacing: -.03em; }
  .foot { display: flex; justify-content: space-between; font-size: 24px; color: #b9c5f2; }
</style>
<div class="brand"><img src="${logo}">${pick('shortName')}</div>
<h1>${pick('lead')}<br><span class="s">${pick('struck')}</span><br><span class="i">${pick('inserted')}</span></h1>
<div class="foot"><span>Global Youth Science &amp; Policy Competition</span><span>Hosted by IES × STEMise</span></div>`

const icon = (radius) =>
  `<!doctype html><style>body { margin: 0 } img { display: block; width: 100vw; border-radius: ${radius} }</style><img src="${logo}">`

const browser = await chromium.launch()
for (const [html, w, h, out] of [
  [og, 1200, 630, 'public/og-image.png'],
  [icon('0'), 180, 180, 'public/apple-touch-icon.png'],
  [icon('50%'), 96, 96, 'public/favicon.png'],
]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: out, omitBackground: true })
  console.log(`wrote ${out}`)
}
await browser.close()
