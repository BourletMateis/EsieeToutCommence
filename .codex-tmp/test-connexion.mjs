import { chromium } from "playwright";
const exe = "/Users/mateisbourlet/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

await page.goto("http://localhost:3477/auth/login", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
await page.addStyleTag({ content: "nextjs-portal,[data-next-badge-root]{display:none!important}" });

page.on("console", (m) => { if (m.type() === "error") console.log("console:", m.text().slice(0, 120)); });

// Le formulaire d'acces rapide contient des champs caches en tete de page:
// on cible donc les champs visibles du formulaire principal.
await page.locator('input[type="email"]:visible').first().fill("etudiant@hub-ecole.dev");
await page.locator('input[type="password"]:visible').first().fill("Test1234!");
await page.screenshot({ path: ".codex-tmp/login-rempli.png" });
await page.locator('button[type="submit"]:visible').first().click();
await page.waitForURL(/dashboard/, { timeout: 30000 }).catch((e) => console.log("pas de redirection:", e.message.slice(0, 80)));
await page.waitForTimeout(4000);

const erreur = await page.locator("text=/erreur|invalid|incorrect/i").first().textContent().catch(() => null);
if (erreur) console.log("message a l'ecran :", erreur.slice(0, 120));

console.log("URL apres connexion :", page.url());
await page.screenshot({ path: ".codex-tmp/dashboard-eleve.png" });
await browser.close();
