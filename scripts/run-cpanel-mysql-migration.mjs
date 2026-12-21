// scripts/run-cpanel-mysql-migration.mjs
// Run this after setting cPanel MySQL credentials in .env.production or .env.local:
//   npm run migrate:cpanel
//
// It reads the SQL from scripts/mysql-schema.sql and executes it
// against your cPanel MySQL database using mysql2.

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2/promise";

const __dirname = dirname(fileURLToPath(import.meta.url));

const requiredVars = [
  "CPANEL_MYSQL_HOST",
  "CPANEL_MYSQL_PORT",
  "CPANEL_MYSQL_USER",
  "CPANEL_MYSQL_PASSWORD",
  "CPANEL_MYSQL_DATABASE",
];

for (const varName of requiredVars) {
  if (!process.env[varName]) {
    console.error(`❌ Missing required env var: ${varName}`);
    console.error(
      "Set CPANEL_MYSQL_HOST, CPANEL_MYSQL_PORT, CPANEL_MYSQL_USER, CPANEL_MYSQL_PASSWORD, CPANEL_MYSQL_DATABASE in your .env files.",
    );
    process.exit(1);
  }
}

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.CPANEL_MYSQL_HOST,
    port: Number(process.env.CPANEL_MYSQL_PORT || 3306),
    user: process.env.CPANEL_MYSQL_USER,
    password: process.env.CPANEL_MYSQL_PASSWORD,
    database: process.env.CPANEL_MYSQL_DATABASE,
    multipleStatements: true,
    ssl: process.env.CPANEL_MYSQL_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  });

  const sqlPath = resolve(__dirname, "mysql-schema.sql");
  let migrationSQL = readFileSync(sqlPath, "utf-8");

  migrationSQL = migrationSQL
    .replace(/--.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  const statements = migrationSQL
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  console.log(`📦 Executing ${statements.length} SQL statements on cPanel MySQL...\n`);

  let succeeded = 0;
  let failed = 0;

  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    try {
      await connection.query(stmt);
      succeeded++;
      const preview = stmt.slice(0, 80).replace(/\n/g, " ");
      console.log(`[${i + 1}/${statements.length}] ✅  ${preview}...`);
    } catch (error) {
      failed++;
      console.error(`[${i + 1}/${statements.length}] ❌ FAILED: ${error.message}`);
      console.error(`   Statement: ${stmt.slice(0, 120)}...`);
    }
  }

  await connection.end();
  console.log(`\n📊 Migration complete. ${succeeded} succeeded, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Migration runner failed:", err);
  process.exit(1);
});