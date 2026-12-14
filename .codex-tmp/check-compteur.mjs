import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });
await page.waitForTimeout(800);

// `content` renvoie la fonction counter() non resolue: on capture donc la
// bande de chiffres a differentes positions de defilement.
let n = 0;
async function lire(label) {
  const el = page.locator("dl").first();
  await el.screenshot({ path: `.codex-tmp/compteur-${n}.png` });
  console.log(label, `compteur-${n}.png`);
  n += 1;
}

const box = await page.locator(".landing-count").first().boundingBox();
for (const [label, y] of [
  ["section juste visible en bas :", box.y - 820],
  ["section centree            :", box.y - 400],
  ["section en haut de l'ecran :", box.y - 80],
  ["section depassee           :", box.y + 600],
]) {
  await page.evaluate((top) => window.scrollTo(0, top), Math.max(0, y));
  await page.waitForTimeout(700);
  await lire(label);
}
await browser.close();
