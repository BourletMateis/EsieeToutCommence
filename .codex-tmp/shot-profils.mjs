import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const neutraliser = "nextjs-portal,[data-next-badge-root]{display:none!important} .landing-reveal,.om-panel,.om-answer,#hero-copy,#hero-visual{animation:none!important;opacity:1!important;transform:none!important}";
const url = "http://localhost:3477/presentation/profils";

const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await d.goto(url, { waitUntil: "networkidle" });
await d.addStyleTag({ content: neutraliser });
await d.waitForTimeout(1000);
await d.screenshot({ path: ".codex-tmp/profils-desk-haut.png" });
await d.screenshot({ path: ".codex-tmp/profils-desk-full.png", fullPage: true });
console.log("sections:", await d.locator("section[id]").count());
console.log("debordement desktop:", await d.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));

const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto(url, { waitUntil: "networkidle" });
await m.addStyleTag({ content: neutraliser });
await m.waitForTimeout(1000);
await m.screenshot({ path: ".codex-tmp/profils-mob-full.png", fullPage: true });
console.log("debordement mobile:", await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
const petites = await m.evaluate(() => [...document.querySelectorAll("a,button")].filter(e => e.offsetParent !== null).map(e => ({t:(e.textContent||"").trim().slice(0,24),h:Math.round(e.getBoundingClientRect().height)})).filter(e => e.h>0 && e.h<44));
console.log("cibles <44px:", petites.length, JSON.stringify(petites.slice(0,4)));
await browser.close();
