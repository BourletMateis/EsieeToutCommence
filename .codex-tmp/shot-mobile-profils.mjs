import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
await mobile.goto('http://localhost:3477/presentation', { waitUntil: 'load' });
await mobile.emulateMedia({ reducedMotion: 'reduce' });
for (const id of ['emargement', 'modules', 'profils']) {
  await mobile.locator(`#${id}`).scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(500);
  await mobile.screenshot({ path: `/tmp/etc-mobile-${id}.png` });
}
await mobile.getByRole('button', { name: 'Ouvrir le menu' }).click();
await mobile.waitForTimeout(300);
await mobile.screenshot({ path: '/tmp/etc-mobile-menu.png' });
await browser.close();
