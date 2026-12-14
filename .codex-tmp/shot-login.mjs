import { chromium } from '@playwright/test';

const url = 'http://localhost:3477/auth/login';
const browser = await chromium.launch({
  executablePath: process.env.ETC_SHOT_CHROME,
});

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(url, { waitUntil: 'load' });
await desktop.waitForTimeout(1800);
await desktop.screenshot({ path: '/tmp/login-desktop-hero.png' });
await desktop.screenshot({ path: '/tmp/login-desktop-full.png', fullPage: true });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
await mobile.goto(url, { waitUntil: 'load' });
await mobile.waitForTimeout(1800);
await mobile.screenshot({ path: '/tmp/login-mobile-hero.png' });
await mobile.screenshot({ path: '/tmp/login-mobile-full.png', fullPage: true });

const overflow = await mobile.evaluate(() => ({
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
}));
console.log('mobile overflow:', JSON.stringify(overflow), overflow.scrollW <= overflow.clientW ? 'OK' : 'DEBORDEMENT');

await browser.close();
