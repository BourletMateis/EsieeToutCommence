import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:3477/auth/login', { waitUntil: 'load' });
await page.getByRole('button', { name: 'Prof' }).click();
await page.waitForTimeout(8000);
console.log('url', page.url());
console.log((await page.locator('form').first().innerText()).slice(0, 400));
await browser.close();
