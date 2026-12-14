import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3477/presentation#emargement", { waitUntil: "networkidle" });
  // Les animations d'apparition sont pilotees par le defilement: on les
  // neutralise pour capturer l'etat final de la section.
  await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root],header{display:none!important} .landing-reveal,.landing-enter,.landing-enter-media{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}" });
  const el = page.locator("#emargement");
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  // Fait defiler jusqu'au bas de la section pour declencher toutes les
  // animations d'entree avant la capture.
  await el.evaluate((n) => n.scrollIntoView({ block: "end" }));
  await page.waitForTimeout(2000);
  await el.screenshot({ path: `.codex-tmp/emargement-${name}.png` });
  await page.close();
}
await browser.close();
