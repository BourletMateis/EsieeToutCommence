import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const neutraliser = "nextjs-portal,[data-next-badge-root]{display:none!important} .landing-reveal,.om-panel,.om-answer,#hero-copy,#hero-visual{animation:none!important;opacity:1!important;transform:none!important}";

for (const largeur of [390, 768, 1440]) {
  const p = await browser.newPage({ viewport: { width: largeur, height: 900 }, deviceScaleFactor: 2 });
  await p.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
  await p.addStyleTag({ content: neutraliser });
  await p.waitForTimeout(700);
  const debord = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const petites = await p.evaluate(() => [...document.querySelectorAll("a,button")]
    .filter(e => e.offsetParent !== null)
    .map(e => ({ t: (e.textContent||"").trim().slice(0,28), h: Math.round(e.getBoundingClientRect().height) }))
    .filter(e => e.h > 0 && e.h < 44));
  console.log(largeur + "px -> debordement:", debord, "px | cibles <44px:", petites.length, JSON.stringify(petites.slice(0,4)));
  if (largeur === 390) await p.screenshot({ path: ".codex-tmp/mob-entete.png", clip: { x: 0, y: 0, width: 390, height: 220 } });
  await p.close();
}
await browser.close();
