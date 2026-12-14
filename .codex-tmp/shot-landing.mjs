import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const neutraliser = "nextjs-portal,[data-next-badge-root]{display:none!important} .landing-reveal,.om-panel,.om-answer,#hero-copy,#hero-visual{animation:none!important;opacity:1!important;transform:none!important}";

const desk = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await desk.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await desk.addStyleTag({ content: neutraliser });
await desk.waitForTimeout(1200);
await desk.screenshot({ path: ".codex-tmp/land-desk-full.png", fullPage: true });
await desk.screenshot({ path: ".codex-tmp/land-desk-hero.png" });

const mob = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await mob.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await mob.addStyleTag({ content: neutraliser });
await mob.waitForTimeout(1200);
await mob.screenshot({ path: ".codex-tmp/land-mob-full.png", fullPage: true });
await mob.screenshot({ path: ".codex-tmp/land-mob-hero.png" });

const debord = await mob.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log("debordement horizontal mobile:", debord, "px");
await browser.close();
