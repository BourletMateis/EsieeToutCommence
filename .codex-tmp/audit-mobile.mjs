import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });

for (const [nom, width, height] of [["mobile 390", 390, 844], ["tablette 768", 768, 1024], ["desktop 1440", 1440, 900]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  // Debordement horizontal: le document est-il plus large que le viewport ?
  const debordement = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    vue: window.innerWidth,
  }));

  // Elements qui depassent reellement du viewport.
  const coupables = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("main *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)) {
        out.push(`${el.tagName.toLowerCase()}.${(el.className || "").toString().slice(0, 40)}`);
      }
    }
    return [...new Set(out)].slice(0, 5);
  });

  // Cibles tactiles trop petites (min 44px recommande).
  const petitesCibles = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a, button")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.height < 44 || r.width < 44)) {
        out.push(`${(el.textContent || "").trim().slice(0, 24)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
    }
    return out.slice(0, 6);
  });

  console.log(`\n--- ${nom} ---`);
  console.log("largeur doc/vue :", debordement.doc, "/", debordement.vue, debordement.doc > debordement.vue ? "DEBORDEMENT" : "ok");
  console.log("elements hors cadre :", coupables.length ? coupables.join(" | ") : "aucun");
  console.log("cibles < 44px :", petitesCibles.length ? petitesCibles.join(" | ") : "aucune");
  await page.close();
}
await browser.close();
