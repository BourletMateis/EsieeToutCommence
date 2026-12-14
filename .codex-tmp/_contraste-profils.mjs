import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3477/presentation/profils", { waitUntil: "networkidle" });
await page.waitForTimeout(900);

// Contraste WCAG de chaque noeud de texte contre son fond effectif.
const resultats = await page.evaluate(() => {
  const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);

  // Tailwind v4 rend les couleurs en oklab/lab: on laisse le navigateur les
  // convertir en rgb via un canvas plutot que de parser a la main.
  const ctx = document.createElement("canvas").getContext("2d");
  const cache = new Map();
  function parse(s) {
    if (!s) return [];
    if (cache.has(s)) return cache.get(s);
    let out;
    if (/^rgba?\(/.test(s)) {
      out = (s.match(/[\d.]+/g) || []).map(Number);
    } else {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = s;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      out = [d[0], d[1], d[2], d[3] / 255];
    }
    cache.set(s, out);
    return out;
  }

  function fondEffectif(el) {
    let n = el;
    while (n && n !== document.documentElement) {
      const c = parse(getComputedStyle(n).backgroundColor);
      if (c.length >= 3 && (c[3] === undefined || c[3] > 0.5)) return c.slice(0, 3);
      n = n.parentElement;
    }
    return [255, 255, 255];
  }

  const out = [];
  for (const el of document.querySelectorAll("main p, main h1, main h2, main h3, main li, main dt, main dd, main span, main a, main button")) {
    const txt = (el.textContent || "").trim();
    if (!txt || el.children.length > 0) continue;
    const st = getComputedStyle(el);
    const fg = parse(st.color);
    const alpha = fg[3] === undefined ? 1 : fg[3];
    const bg = fondEffectif(el);
    const compose = fg.slice(0, 3).map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));
    const [a, b] = [lum(compose), lum(bg)].sort((x, y) => y - x);
    const ratio = (a + 0.05) / (b + 0.05);
    const taille = parseFloat(st.fontSize);
    const gras = parseInt(st.fontWeight, 10) >= 700;
    // Seuil WCAG AA: 3:1 pour le grand texte, 4.5:1 sinon.
    const seuil = taille >= 24 || (taille >= 18.66 && gras) ? 3 : 4.5;
    if (ratio < seuil) out.push({ txt: txt.slice(0, 46), ratio: ratio.toFixed(2), seuil, taille: Math.round(taille) });
  }
  return out;
});

if (resultats.length === 0) console.log("Contraste: tous les textes passent WCAG AA.");
else {
  console.log(`Contraste: ${resultats.length} textes sous le seuil AA`);
  for (const r of resultats.slice(0, 12)) console.log(` ${r.ratio}:1 (seuil ${r.seuil}, ${r.taille}px) "${r.txt}"`);
}
await browser.close();
