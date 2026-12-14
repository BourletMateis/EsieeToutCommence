import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
for (const chemin of ["/presentation", "/presentation/profils"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const ko = [];
  page.on("response", (r) => { if (r.status() >= 400) ko.push(r.status() + " " + r.url()); });
  await page.goto("http://localhost:3477" + chemin, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  console.log(chemin, "->", ko.length ? ko : "aucune erreur reseau");
  await page.close();
}
await browser.close();
