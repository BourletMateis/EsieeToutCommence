import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

// Poids transfere par type de ressource.
const poids = {};
page.on("response", async (res) => {
  try {
    const type = res.request().resourceType();
    const buf = await res.body().catch(() => null);
    if (buf) poids[type] = (poids[type] || 0) + buf.length;
  } catch {}
});

await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const vitals = await page.evaluate(
  () =>
    new Promise((resolve) => {
      const out = { lcp: 0, cls: 0 };
      new PerformanceObserver((l) => {
        const e = l.getEntries();
        out.lcp = Math.round(e[e.length - 1].startTime);
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      setTimeout(() => resolve(out), 1200);
    }),
);

// Alt manquants et hierarchie des titres.
const a11y = await page.evaluate(() => ({
  imagesSansAlt: [...document.querySelectorAll("img")].filter((i) => !i.alt).length,
  images: document.querySelectorAll("img").length,
  titres: [...document.querySelectorAll("h1,h2,h3")].map((h) => h.tagName),
  langue: document.documentElement.lang || "absent",
}));

console.log("LCP :", vitals.lcp, "ms (cible < 2500)");
console.log("CLS :", vitals.cls.toFixed(3), "(cible < 0.1)");
console.log("Poids par type :");
for (const [k, v] of Object.entries(poids).sort((a, b) => b[1] - a[1])) {
  console.log(" ", k.padEnd(10), (v / 1024).toFixed(0), "Ko");
}
console.log("Images sans alt :", a11y.imagesSansAlt, "sur", a11y.images);
console.log("Attribut lang :", a11y.langue);
console.log("Hierarchie titres :", a11y.titres.join(" "));
await browser.close();
