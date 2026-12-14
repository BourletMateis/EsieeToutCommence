import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });
  await page.waitForTimeout(2000);
  // Capture le premier ecran tel que le visiteur le voit, sans defiler.
  await page.screenshot({ path: `.codex-tmp/hero-${name}.png` });
  await page.close();
}
await browser.close();
