// Contraste WCAG des textes de la section modules sur le fond bleu produit.
function lin(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
function lum([r, g, b]) {
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
// Composite d'un blanc semi-transparent sur le fond.
function surFond(alpha, fond) {
  return fond.map((c) => Math.round(255 * alpha + c * (1 - alpha)));
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const FOND = [4, 113, 166]; // #0471a6
for (const [label, alpha] of [
  ["texte plein (blanc)      ", 1],
  ["resume de famille (70%)  ", 0.7],
  ["resume de famille (60%)  ", 0.6],
  ["filet (20%)              ", 0.2],
]) {
  const couleur = surFond(alpha, FOND);
  console.log(label, ratio(couleur, FOND).toFixed(2), ":1");
}
