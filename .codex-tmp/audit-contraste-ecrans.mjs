/**
 * Audit chiffre: contraste WCAG de chaque texte des ecrans de roles,
 * plus les tailles de police reellement rendues.
 */
import { chromium } from '@playwright/test'

const lum = ([r, g, b]) => {
  const f = (v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
const rgb = (s) => s.match(/\d+/g).slice(0, 3).map(Number)

const navigateur = await chromium.launch()
const ctx = await navigateur.newContext({ viewport: { width: 1440, height: 1000 } })
const page = await ctx.newPage()
await page.goto('http://localhost:3000/presentation', { waitUntil: 'networkidle' })

const onglets = await page.locator('[role="tab"]').count()
const vus = new Map()

for (let i = 0; i < onglets; i += 1) {
  await page.locator('[role="tab"]').nth(i).click()
  await page.waitForTimeout(350)
  const textes = await page.evaluate(() => {
    const sortie = []
    const panneau = document.querySelector('.om-panel')
    const fond = (el) => {
      let n = el
      while (n) {
        const c = getComputedStyle(n).backgroundColor
        if (c && !c.includes('rgba(0, 0, 0, 0)')) return c
        n = n.parentElement
      }
      return 'rgb(255,255,255)'
    }
    for (const el of panneau.querySelectorAll('*')) {
      const t = [...el.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim().length > 1,
      )
      if (!t) continue
      const s = getComputedStyle(el)
      sortie.push({
        texte: el.textContent.trim().slice(0, 26),
        couleur: s.color,
        fond: fond(el),
        taille: parseFloat(s.fontSize),
        poids: s.fontWeight,
      })
    }
    return sortie
  })
  for (const t of textes) vus.set(t.texte, t)
}

let echecs = 0
let minTaille = 99
for (const t of vus.values()) {
  const r = ratio(rgb(t.couleur), rgb(t.fond))
  const gros = t.taille >= 18.66 || (t.taille >= 14 && Number(t.poids) >= 700)
  const seuil = gros ? 3 : 4.5
  minTaille = Math.min(minTaille, t.taille)
  if (r < seuil) {
    echecs += 1
    console.log(`ECHEC ${r.toFixed(2)}:1 (seuil ${seuil}) ${t.taille}px "${t.texte}"`)
  }
}
console.log(`total textes=${vus.size} echecs=${echecs} plus_petite_police=${minTaille}px`)

await navigateur.close()
