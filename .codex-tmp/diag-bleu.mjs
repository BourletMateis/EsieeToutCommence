import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const infos = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("main p")) {
    const t = (el.textContent || "").trim();
    if (!t.startsWith("De l'appel") && !t.startsWith("Votre fichier")) continue;
    let n = el, fond = "?";
    while (n) {
      const c = getComputedStyle(n).backgroundColor;
      if (c && c !== "rgba(0, 0, 0, 0)") { fond = `${n.tagName}.${(n.className||"").toString().slice(0,30)} ${c}`; break; }
      n = n.parentElement;
    }
    out.push({ texte: t.slice(0, 30), couleur: getComputedStyle(el).color, fond });
  }
  return out;
});
console.log(infos);
await browser.close();
