import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://localhost:3477/auth/login', { waitUntil: 'load' });
const info = await p.evaluate(() => {
  const a = [...document.querySelectorAll('a')].find(x => x.textContent.includes('oublié'));
  const s = getComputedStyle(a);
  return { classes: a.className, display: s.display, minH: s.minHeight, padY: s.paddingTop, h: a.getBoundingClientRect().height };
});
console.log(JSON.stringify(info, null, 2));
await b.close();
