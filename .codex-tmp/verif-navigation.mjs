import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

// Aller-retour accueil -> profils depuis chaque onglet de role.
await page.goto("http://localhost:3477/presentation", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });
for (const role of ["Élève", "Professeur", "Direction", "Parent d'élève"]) {
  await page.getByRole("tab", { name: role, exact: true }).click();
  await page.waitForTimeout(250);
  await page.getByRole("link", { name: /Toutes ses fonctionnalités/ }).click();
  await page.waitForLoadState("networkidle");
  const url = page.url();
  const titreVisible = await page.locator(`section${url.includes("#") ? "#" + url.split("#")[1] : ""} h2`).first().innerText();
  console.log(role, "->", url.replace("http://localhost:3477", ""), "| section:", titreVisible);
  await page.goBack();
  await page.waitForLoadState("networkidle");
}

// Ancres depuis le sommaire de la page profils.
await page.goto("http://localhost:3477/presentation/profils", { waitUntil: "networkidle" });
await page.getByRole("link", { name: "Secrétariat", exact: true }).click();
await page.waitForTimeout(600);
const cache = await page.evaluate(() => {
  const s = document.getElementById("secretariat");
  return Math.round(s.getBoundingClientRect().top);
});
console.log("ancre Secrétariat, position du haut de section:", cache, "px (en-tete = 68px)");

// Lien retour vers l'accueil.
await page.getByRole("link", { name: /Retour à l'accueil/ }).first().click();
await page.waitForLoadState("networkidle");
console.log("retour ->", page.url().replace("http://localhost:3477", ""));
await browser.close();
