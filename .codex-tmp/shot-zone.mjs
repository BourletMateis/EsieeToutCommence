import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important} .landing-reveal,.landing-enter,.landing-enter-media{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}" });
await page.waitForTimeout(1200);
// Zone allant du bas du hero au debut des modules: sert a juger la section
// chiffres dans son contexte immediat.
const y = Number(process.argv[2] ?? 700);
const h = Number(process.argv[3] ?? 1100);
await page.screenshot({ path: `.codex-tmp/zone-${y}.png`, fullPage: true, clip: { x: 0, y, width: 1440, height: h } });
await browser.close();
