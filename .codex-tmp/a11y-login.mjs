import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:3477/auth/login', { waitUntil: 'load' });

const res = await page.evaluate(() => {
  // Les couleurs calculees sont en oklch(). On les convertit en sRGB reel en
  // les peignant sur un canvas et en relisant le pixel.
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const toRGB = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = css; ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  };
  const out = [];
  for (const el of document.querySelectorAll('a, button, p, h1, h2, h3, label, input')) {
    if (!el.textContent?.trim()) continue;
    const s = getComputedStyle(el);
    let bg = 'rgb(255,255,255)', n = el;
    while (n) {
      const c = getComputedStyle(n).backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') { bg = c; break; }
      n = n.parentElement;
    }
    out.push({ t: el.textContent.trim().slice(0, 26), fg: toRGB(s.color), bg: toRGB(bg), size: parseFloat(s.fontSize), weight: Number(s.fontWeight) });
  }
  return out;
});

const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };

let fails = 0, worst = 99;
for (const r of res) {
  const L1 = lum(r.fg), L2 = lum(r.bg);
  const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  const large = r.size >= 24 || (r.size >= 18.66 && r.weight >= 700);
  const min = large ? 3 : 4.5;
  worst = Math.min(worst, ratio / min);
  if (ratio < min) { console.log(`FAIL ${ratio.toFixed(2)} (min ${min}) "${r.t}"`); fails++; }
}
console.log(fails === 0 ? `contraste: ${res.length} elements, tous conformes WCAG AA` : `contraste: ${fails} echecs sur ${res.length}`);

await page.keyboard.press('Tab');
console.log('premier focus clavier:', await page.evaluate(() => { const a = document.activeElement; return a ? `${a.tagName} "${(a.textContent || '').trim().slice(0, 24)}"` : 'aucun'; }));
await browser.close();
