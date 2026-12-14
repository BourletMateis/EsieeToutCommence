/**
 * Execute un fichier SQL multi-commandes sur la base distante.
 * Le CLI Supabase passe par des prepared statements et refuse les scripts
 * a plusieurs instructions; on utilise donc un client Postgres direct.
 *
 * Usage : node .codex-tmp/run-sql.mjs <fichier.sql>
 * Le mot de passe est lu dans ETC_DBPASS, jamais code en dur.
 */
import { readFileSync } from "node:fs";
import pg from "pg";

const fichier = process.argv[2];
if (!fichier) {
  console.error("Usage: node .codex-tmp/run-sql.mjs <fichier.sql>");
  process.exit(1);
}

const motDePasse = process.env.ETC_DBPASS;
if (!motDePasse) {
  console.error("ETC_DBPASS manquant.");
  process.exit(1);
}

const client = new pg.Client({
  host: "aws-1-eu-west-1.pooler.supabase.com",
  port: 5432,
  user: "postgres.nmltxkhvswaoxlnahqwd",
  password: motDePasse,
  database: "postgres",
  ssl: { rejectUnauthorized: false },
});

const sql = readFileSync(fichier, "utf8");
await client.connect();
try {
  await client.query(sql);
  console.log("OK:", fichier);
} catch (e) {
  console.error("ECHEC:", e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
