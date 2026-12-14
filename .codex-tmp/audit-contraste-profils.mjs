import fs from "node:fs";
let src = fs.readFileSync(".codex-tmp/audit-contraste.mjs", "utf8");
src = src.replace("http://localhost:3477/presentation", "http://localhost:3477/presentation/profils");
fs.writeFileSync(".codex-tmp/_contraste-profils.mjs", src);
