import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const BASE = 'http://localhost:3000'
const OUT = '/Users/mateisbourlet/Developer/EsieeToutCommence/.codex-tmp/shots'
const PASS = 'Test1234!'

const CIBLES = [
  { compte: 'etudiant@hub-ecole.dev', nom: 'eleve', pages: [
    ['/dashboard', 'dashboard'],
    ['/dashboard/pedagogie/notes', 'notes'],
    ['/dashboard/emploi-du-temps', 'edt'],
  ]},
  { compte: 'prof@hub-ecole.dev', nom: 'prof', pages: [
    ['/dashboard', 'dashboard'],
    ['/dashboard/emargement', 'emargement'],
  ]},
]

mkdirSync(OUT, { recursive: true })

const navigateur = await chromium.launch()

for (const cible of CIBLES) {
  const ctx = await navigateur.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  })
  const page = await ctx.newPage()

  await page.goto(`${BASE}/auth/login`, { waitUntil: 'domcontentloaded' })
  await page.fill('#email', cible.compte)
  await page.fill('#password', PASS)
  await page.click('button[type="submit"]:not([aria-hidden])')

  try {
    await page.waitForURL('**/dashboard', { timeout: 20000 })
  } catch {
    console.log(`ECHEC LOGIN ${cible.nom} -> url=${page.url()}`)
    await page.screenshot({ path: `${OUT}/echec-${cible.nom}.png` })
    await ctx.close()
    continue
  }

  for (const [chemin, label] of cible.pages) {
    try {
      const rep = await page.goto(`${BASE}${chemin}`, { waitUntil: 'networkidle', timeout: 30000 })
      await page.waitForTimeout(1200)
      await page.screenshot({ path: `${OUT}/${cible.nom}-${label}.png` })
      console.log(`OK ${cible.nom}-${label} status=${rep?.status()} url=${page.url()}`)
    } catch (e) {
      console.log(`ERREUR ${cible.nom}-${label}: ${e.message.split('\n')[0]}`)
    }
  }

  await ctx.close()
}

await navigateur.close()
console.log('termine')
