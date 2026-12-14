import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important} .landing-reveal,.landing-enter,.landing-enter-media{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}" });
await page.waitForTimeout(1500);
await page.screenshot({ path: ".codex-tmp/full-page.png", fullPage: true });
await browser.close();
