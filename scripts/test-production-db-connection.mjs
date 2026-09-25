// scripts/test-production-db-connection.mjs
// Test the MySQL database connection that the app uses in production.
//
// Usage:
//   node --env-file=.env.production scripts/test-production-db-connection.mjs
//
// What it does:
//   1. Loads environment variables from .env.production (via --env-file).
//   2. Tests the connection using the MYSQL_* vars that lib/db.ts reads at runtime.
//   3. If CPANEL_MYSQL_* vars are present, additionally tests that target.
//   4. Runs SELECT 1, SHOW TABLES, and row counts for core tables to prove
//      the connection is real and usable, not just openable.
//
// Exit codes:
//   0 - all tested connections succeeded
//   1 - one or more connections failed

import mysql from "mysql2/promise";

const CORE_TABLES = [
  "videos",
  "categories",
  "users",
  "comments",
  "search_terms",
  "support_tickets",
  "playlists",
];

const MYSQL_PREFIX = {
  app: "MYSQL_",
  cpanel: "CPANEL_MYSQL_",
};

function buildConfig(prefix) {
  const hostVar = `${prefix}HOST`;
  const userVar = `${prefix}USER`;
  const passVar = `${prefix}PASSWORD`;
  const dbVar = `${prefix}DATABASE`;
  const portVar = `${prefix}PORT`;
  const sslVar = `${prefix}SSL`;

  const config = {
    host: process.env[hostVar] || "127.0.0.1",
    port: Number(process.env[portVar] || 3306),
    user: process.env[userVar],
    password: process.env[passVar],
    database: process.env[dbVar],
    waitForConnections: true,
    connectionLimit: 1,
    queueLimit: 0,
    dateStrings: true,
    connectTimeout: 10000,
  };

  if (process.env[sslVar] === "true" || process.env[`${prefix}REQUIRE_SSL`] === "true") {
    config.ssl = { rejectUnauthorized: false };
  }

  const missing = [hostVar, userVar, passVar, dbVar].filter((v) => !process.env[v]);

  return { config, missing, label: `${prefix.replace(/_$/, "")}` };
}

function box(title, lines) {
  const width = 70;
  const bar = "─".repeat(width);
  const pad = (s) => `${s}` + " ".repeat(Math.max(0, width - s.length - 1));
  console.log(`\n${bar}`);
  console.log(pad(` ${title} `));
  console.log(bar);
  for (const line of lines) {
    console.log(` ${pad(line)} `);
  }
  console.log(bar);
}

async function testConnection(label, { config, missing }) {
  const results = [];

  if (missing.length > 0) {
    results.push(`Status: SKIP (missing ${missing.join(", ")})`);
    box(`${label} connection`, results);
    return { label, ok: false, skipped: true, missing };
  }

  results.push(`Host: ${config.host}:${config.port}`);
  results.push(`User: ${config.user}`);
  results.push(`Database: ${config.database}`);
  results.push(`SSL: ${config.ssl ? "enabled" : "disabled"}`);

  const pool = mysql.createPool(config);
  let ok = false;

  try {
    const t0 = Date.now();
    const [ping] = await pool.execute("SELECT 1 as test");
    const ms = Date.now() - t0;
    results.push(`SELECT 1: ${JSON.stringify(ping[0].test)} in ${ms}ms`);

    const [tables] = await pool.execute(
      "SELECT TABLE_NAME as name FROM information_schema.tables WHERE table_schema = ? AND TABLE_TYPE='BASE TABLE'",
      [config.database],
    );
    const tableNames = tables.map((t) => t.name);
    results.push(`Tables found: ${tableNames.length}`);
    results.push(`Tables: ${tableNames.sort().join(", ") || "(none)"}`);

    for (const table of CORE_TABLES) {
      try {
        const [rows] = await pool.execute(`SELECT COUNT(*) as count FROM \`${table}\``);
        results.push(`  ${table}: ${rows[0].count} rows`);
      } catch (e) {
        results.push(`  ${table}: table missing (${(e).message.split("\n")[0]})`);
      }
    }

    ok = true;
    results.push(`Status: PASS ✅`);
  } catch (err) {
    ok = false;
    results.push(`Status: FAIL ❌`);
    results.push(`Error: ${(err).message.split("\n")[0]}`);
  } finally {
    await pool.end();
  }

  box(`${label} connection`, results);
  return { label, ok, skipped: false, missing: [] };
}

async function main() {
  const appResult = await testConnection("App runtime (MYSQL_*)", buildConfig(MYSQL_PREFIX.app));

  let cpanelResult = null;
  if (process.env.CPANEL_MYSQL_HOST) {
    cpanelResult = await testConnection("cPanel target (CPANEL_MYSQL_*)", buildConfig(MYSQL_PREFIX.cpanel));
  } else {
    box("cPanel target (CPANEL_MYSQL_*)", ["Status: SKIP (no CPANEL_MYSQL_* vars set)"]);
  }

  // Summary
  const summary = [];
  summary.push(`App runtime (MYSQL_*): ${appResult.skipped ? "skipped" : appResult.ok ? "PASS ✅" : "FAIL ❌"}`);
  if (cpanelResult) {
    summary.push(
      `cPanel target (CPANEL_MYSQL_*): ${cpanelResult.skipped ? "skipped" : cpanelResult.ok ? "PASS ✅" : "FAIL ❌"}`,
    );
  } else {
    summary.push("cPanel target (CPANEL_MYSQL_*): not configured");
  }

  box("Production DB connection test summary", summary);

  const allOk = (cpanelResult ? cpanelResult.ok : true) && appResult.ok;
  console.log(`\nOverall: ${allOk ? "ALL CONNECTIONS OK ✅" : "ONE OR MORE CONNECTIONS FAILED ❌"}\n`);

  process.exit(allOk ? 0 : 1);
}

main().catch((err) => {
  console.error("Unexpected failure:", err);
  process.exit(1);
});
