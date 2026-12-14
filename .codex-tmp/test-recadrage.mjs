/**
 * Test: une capture RECADREE sur une seule carte tient-elle dans le panneau
 * des onglets de roles (742x312 en desktop, 350 de large en mobile) ?
 */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000'
const dossier = new URL('./shots/', import.meta.url).pathname

const navigateur = await chromium.launch()
const ctx = await navigateur.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 2,
})
const page = await ctx.newPage()

await page.goto(`${BASE}/auth/login`, { waitUntil: 'domcontentloaded' })
await page.fill('#email', 'etudiant@hub-ecole.dev')
await page.fill('#password', 'Test1234!')
await page.click('button[type="submit"]:not([aria-hidden])')
await page.waitForURL('**/dashboard', { timeout: 20000 })
await page.goto(`${BASE}/dashboard/pedagogie/notes`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
await page.addStyleTag({
  content: 'nextjs-portal,[data-nextjs-toast]{display:none !important}',
})

// On isole la premiere carte de matiere, sans la navigation ni la barre laterale.
const boite = await page.evaluate(() => {
  const titre = [...document.querySelectorAll('*')].find(
    (el) => el.children.length === 0 && el.textContent?.trim() === 'Mathématiques',
  )
  if (!titre) throw new Error('carte matiere introuvable')
  let carte = titre
  while (carte.parentElement && carte.getBoundingClientRect().height < 250) {
    carte = carte.parentElement
  }
  const r = carte.getBoundingClientRect()
  return { x: r.x, y: r.y, width: r.width, height: r.height }
})

console.log('carte reelle =', Math.round(boite.width), 'x', Math.round(boite.height))
console.log('ratio carte =', (boite.width / boite.height).toFixed(2), '| ratio panneau = 2.38')

await page.screenshot({ path: `${dossier}test-carte-recadree.png`, clip: boite })
await navigateur.close()
