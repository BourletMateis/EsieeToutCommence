/**
 * L'ecran « secretariat » n'est pas dans les onglets de l'accueil
 * (surAccueil: false): il ne se voit que sur /presentation/profils.
 * On le capture la, plus un controle global de la page.
 */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000/presentation/profils'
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
  const erreurs = []
  page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()))

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content: 'nextjs-portal,[data-nextjs-toast]{display:none !important}',
  })
  await page.waitForTimeout(600)

  const secretariat = page.locator('#secretariat')
  if (await secretariat.count()) {
    await secretariat.scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await secretariat.screenshot({ path: `${dossier}profils-${f.nom}-secretariat.png` })
  }

  const deborde = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  const emdash = await page.evaluate(
    () => (document.body.innerText.match(/[\u2014\u2013]/g) || []).length,
  )
  console.log(`${f.nom}: deb=${deborde}px erreurs=${erreurs.length} emdash=${emdash}`)

  await ctx.close()
}

await navigateur.close()
