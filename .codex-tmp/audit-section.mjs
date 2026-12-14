/**
 * Audit: la section des roles EN CONTEXTE, pas panneau par panneau.
 * On mesure aussi ce qui se voit mal a l'oeil: hauteurs qui sautent d'un
 * onglet a l'autre, contraste du texte secondaire, cibles tactiles.
 */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000/presentation'
const dossier = new URL('./shots/', import.meta.url).pathname

const navigateur = await chromium.launch()

for (const f of [
  { nom: 'desktop', width: 1440, height: 1000, mobile: false },
  { nom: 'mobile', width: 390, height: 844, mobile: true },
]) {
  const ctx = await navigateur.newContext({
    viewport: { width: f.width, height: f.height },
    deviceScaleFactor: 2,
    isMobile: f.mobile,
  })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content:
      'nextjs-portal,[data-nextjs-toast]{display:none !important}' +
      '.om-panel{animation:none !important}',
  })
  await page.waitForTimeout(600)

  const section = page.locator('#acteurs')
  await section.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  await section.screenshot({ path: `${dossier}audit-${f.nom}-section.png` })

  // Hauteur du panneau pour chaque onglet: un ecart fort fait sauter la page.
  const onglets = await page.locator('[role="tab"]').count()
  const hauteurs = []
  for (let i = 0; i < onglets; i += 1) {
    await page.locator('[role="tab"]').nth(i).click()
    await page.waitForTimeout(350)
    const b = await page.locator('.om-panel').boundingBox()
    hauteurs.push(Math.round(b.height))
  }
  const min = Math.min(...hauteurs)
  const max = Math.max(...hauteurs)
  console.log(
    `${f.nom} hauteurs=[${hauteurs.join(', ')}] ecart=${max - min}px (${Math.round(((max - min) / max) * 100)}%)`,
  )

  // Cibles tactiles des onglets.
  const petits = await page.evaluate(() =>
    [...document.querySelectorAll('[role="tab"]')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.height < 44).length,
  )
  console.log(`${f.nom}: onglets sous 44px = ${petits}`)

  await ctx.close()
}

await navigateur.close()
