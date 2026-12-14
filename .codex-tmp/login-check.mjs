import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.ETC_SHOT_CHROME });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
await page.goto('http://localhost:3477/auth/login', { waitUntil: 'load' });

const petits = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll('a, button, input')) {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.height < 44) out.push(`${el.tagName} "${(el.textContent||'').trim().slice(0,24)}" h=${Math.round(r.height)}`);
  }
  return out;
});
console.log('cibles tactiles < 44px:', petits.length ? petits : 'aucune');

// Le champ mot de passe doit basculer en clair puis revenir masque.
const avant = await page.locator('#password').getAttribute('type');
await page.getByRole('button', { name: 'Afficher le mot de passe' }).click();
const pendant = await page.locator('#password').getAttribute('type');
await page.getByRole('button', { name: 'Masquer le mot de passe' }).click();
const apres = await page.locator('#password').getAttribute('type');
console.log(`bascule mot de passe: ${avant} -> ${pendant} -> ${apres}`, (avant==='password'&&pendant==='text'&&apres==='password')?'OK':'ECHEC');

// L'etiquette doit etre reliee au champ.
const lien = await page.evaluate(() => {
  const i = document.getElementById('email');
  const l = document.querySelector('label[for="email"]');
  return !!(i && l);
});
console.log('label relie au champ email:', lien ? 'OK' : 'ECHEC');
await browser.close();
