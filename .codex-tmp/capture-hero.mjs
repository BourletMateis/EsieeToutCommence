/**
 * Capture du vrai tableau de bord eleve pour le hero de /presentation.
 * Retire l'indicateur de dev Next.js et coupe sous la derniere rangee utile.
 */
import { chromium } from '@playwright/test'

const BASE = 'http://localhost:3000'
const SORTIE = new URL('./shots/hero-dashboard.png', import.meta.url).pathname

const navigateur = await chromium.launch()
const ctx = await navigateur.newContext({
  viewport: { width: 1440, height: 1200 },
  deviceScaleFactor: 2,
})
const page = await ctx.newPage()

await page.goto(`${BASE}/auth/login`, { waitUntil: 'domcontentloaded' })
await page.fill('#email', 'etudiant@hub-ecole.dev')
await page.fill('#password', 'Test1234!')
await page.click('button[type="submit"]:not([aria-hidden])')
await page.waitForURL('**/dashboard', { timeout: 20000 })
await page.goto(`${BASE}/dashboard`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

// L'indicateur de dev Next.js n'a rien a faire dans une capture produit.
await page.addStyleTag({
  content: 'nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important }',
})
await page.waitForTimeout(300)

// On coupe juste sous la carte « Dernieres actualites »: la rangee de
// statistiques en dessous contient une carte vide (« Supports de cours: — »).
const hauteur = await page.evaluate(() => {
  const lien = [...document.querySelectorAll('a, button')].find((el) =>
    el.textContent?.includes('Tout voir'),
  )
  if (!lien) throw new Error('carte actualites introuvable')
  let carte = lien
  while (carte.parentElement && carte.getBoundingClientRect().height < 260) {
    carte = carte.parentElement
  }
  return Math.round(carte.getBoundingClientRect().bottom + 20)
})

console.log('hauteur de coupe =', hauteur)

await page.screenshot({
  path: SORTIE,
  clip: { x: 0, y: 0, width: 1440, height: hauteur },
})

console.log('ecrit ->', SORTIE)
await navigateur.close()
