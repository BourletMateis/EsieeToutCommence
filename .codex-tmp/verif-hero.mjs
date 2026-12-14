/** Verification visuelle du hero apres remplacement du faux tableau de bord. */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000/presentation'
const dossier = new URL('./shots/', import.meta.url).pathname

const formats = [
  { nom: 'desktop', width: 1440, height: 900 },
  { nom: 'mobile', width: 390, height: 844 },
]

const navigateur = await chromium.launch()

for (const f of formats) {
  const ctx = await navigateur.newContext({
    viewport: { width: f.width, height: f.height },
    deviceScaleFactor: 2,
    isMobile: f.nom === 'mobile',
  })
  const page = await ctx.newPage()
  const erreurs = []
  page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()))

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  await page.addStyleTag({
    content: 'nextjs-portal,[data-nextjs-toast]{display:none !important}',
  })

  // L'image du hero est-elle vraiment chargee ?
  const img = await page.evaluate(() => {
    const el = document.querySelector('#hero-visual img')
    if (!el) return null
    const r = el.getBoundingClientRect()
    return {
      complete: el.complete,
      naturelle: `${el.naturalWidth}x${el.naturalHeight}`,
      affichee: `${Math.round(r.width)}x${Math.round(r.height)}`,
      src: el.currentSrc.split('?')[0].slice(-60),
    }
  })

  // Debordement horizontal ?
  const debordement = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )

  console.log(`${f.nom}: image=${JSON.stringify(img)} debordement=${debordement}px erreurs=${erreurs.length}`)

  await page.screenshot({ path: `${dossier}verif-${f.nom}.png`, fullPage: false })
  await ctx.close()
}

await navigateur.close()
