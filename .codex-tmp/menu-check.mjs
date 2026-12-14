import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
await page.goto('http://localhost:3477/presentation', { waitUntil: 'load' });
await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: '/tmp/etc-mobile-menu.png' });

// Cibles tactiles: tout element interactif doit faire au moins 44px de haut.
const petits = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll('a, button')) {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.height < 44) out.push(`${el.tagName} "${(el.textContent||'').trim().slice(0,28)}" h=${Math.round(r.height)}`);
  }
  return out;
});
console.log('cibles tactiles < 44px:', petits.length ? petits : 'aucune');
await browser.close();
