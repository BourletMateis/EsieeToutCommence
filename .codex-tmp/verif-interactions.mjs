import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });

for (const role of ["Professeur", "Responsable pédagogique", "Direction", "Tuteur professionnel", "Parent d'élève"]) {
  await page.getByRole("tab", { name: role, exact: true }).click();
  await page.waitForTimeout(350);
  const visible = await page.locator("#acteurs .om-panel").first().isVisible();
  console.log("onglet", role, "-> ecran visible:", visible);
}
await page.getByRole("tab", { name: "Direction", exact: true }).click();
await page.waitForTimeout(400);
await page.locator("#acteurs").screenshot({ path: ".codex-tmp/onglet-direction.png" });

await page.getByRole("button", { name: /Que devient notre planning/ }).click();
await page.waitForTimeout(350);
const reponse = await page.locator(".om-answer").innerText();
console.log("FAQ ouverte:", reponse.slice(0, 60));

// Menu mobile
const mob = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await mob.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await mob.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });
await mob.getByRole("button", { name: "Ouvrir le menu" }).click();
await mob.waitForTimeout(400);
console.log("menu mobile ouvert:", await mob.locator("#menu-landing").isVisible());
await mob.screenshot({ path: ".codex-tmp/mob-menu.png", clip: { x: 0, y: 0, width: 390, height: 500 } });
await browser.close();
