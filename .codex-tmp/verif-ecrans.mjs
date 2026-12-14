/**
 * Verification visuelle des six onglets de roles, desktop et mobile.
 * Controle aussi: debordement horizontal, erreurs console, em-dash visibles.
 */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000/presentation'
const dossier = new URL('./shots/', import.meta.url).pathname

const formats = [
  { nom: 'desktop', width: 1440, height: 1000, mobile: false },
  { nom: 'mobile', width: 390, height: 844, mobile: true },
]

const navigateur = await chromium.launch()

for (const f of formats) {
  const ctx = await navigateur.newContext({
    viewport: { width: f.width, height: f.height },
    deviceScaleFactor: 2,
    isMobile: f.mobile,
  })
  const page = await ctx.newPage()
  const erreurs = []
  page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()))

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content: 'nextjs-portal,[data-nextjs-toast]{display:none !important}',
  })

  const onglets = await page.locator('[role="tab"]').allTextContents()

  for (let i = 0; i < onglets.length; i += 1) {
    await page.locator('[role="tab"]').nth(i).click()
    await page.waitForTimeout(500)

    const panneau = page.locator('.om-panel')
    const boite = await panneau.boundingBox()
    const slug = onglets[i].toLowerCase().replace(/[^a-z]+/g, '-').slice(0, 14)
    await panneau.screenshot({ path: `${dossier}role-${f.nom}-${slug}.png` })

    const deborde = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    console.log(
      `${f.nom} ${onglets[i]}: ${Math.round(boite.width)}x${Math.round(boite.height)} deb=${deborde}px`,
    )
  }

  // Em-dash visibles dans le texte rendu ?
  const emdash = await page.evaluate(() => {
    const t = document.body.innerText
    return (t.match(/[\u2014\u2013]/g) || []).length
  })
  console.log(`${f.nom}: erreurs=${erreurs.length} emdash=${emdash}`)

  await ctx.close()
}

await navigateur.close()
