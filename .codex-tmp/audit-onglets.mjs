/** Capture de la section entiere pour chaque onglet, en contexte. */
import { chromium } from '@playwright/test'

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
  await page.goto('http://localhost:3000/presentation', { waitUntil: 'networkidle' })
  await page.addStyleTag({
    content:
      'nextjs-portal,[data-nextjs-toast]{display:none !important}' +
      '.om-panel{animation:none !important}',
  })
  const section = page.locator('#acteurs')
  await section.scrollIntoViewIfNeeded()

  for (const i of [1, 2, 4]) {
    await page.locator('[role="tab"]').nth(i).click()
    await page.waitForTimeout(400)
    await section.screenshot({ path: `${dossier}audit-${f.nom}-onglet${i}.png` })
  }
  await ctx.close()
}
await navigateur.close()
