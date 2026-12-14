import { chromium } from '@playwright/test';

const url = 'http://localhost:3477/presentation';
const browser = await chromium.launch({
  executablePath: process.env.ETC_SHOT_CHROME,
});

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(url, { waitUntil: 'load' });
await desktop.waitForTimeout(1800);
await desktop.screenshot({ path: '/tmp/etc-desktop-hero.png' });
for (const id of ['emargement', 'modules', 'profils']) {
  await desktop.locator(`#${id}`).scrollIntoViewIfNeeded();
  await desktop.waitForTimeout(600);
  await desktop.screenshot({ path: `/tmp/etc-desktop-${id}.png` });
}
/* Pleine page en mouvement reduit: le contenu Reveal est visible sans animation. */
await desktop.emulateMedia({ reducedMotion: 'reduce' });
await desktop.waitForTimeout(300);
await desktop.screenshot({ path: '/tmp/etc-desktop-full.png', fullPage: true });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
await mobile.goto(url, { waitUntil: 'load' });
await mobile.waitForTimeout(1800);
await mobile.screenshot({ path: '/tmp/etc-mobile-hero.png' });
await mobile.emulateMedia({ reducedMotion: 'reduce' });
await mobile.waitForTimeout(300);
await mobile.screenshot({ path: '/tmp/etc-mobile-full.png', fullPage: true });

const overflow = await mobile.evaluate(() => ({
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
}));
console.log('mobile overflow:', JSON.stringify(overflow), overflow.scrollW <= overflow.clientW ? 'OK' : 'DEBORDEMENT');

await browser.close();
