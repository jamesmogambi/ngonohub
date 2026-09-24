import mysql from "mysql2/promise";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const TABLES = [
  "categories",
  "users",
  "support_tickets",
  "videos",
  "search_terms",
  "comments",
  "playlists",
] as const;

async function createPool() {
  return mysql.createPool({
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER!,
    password: process.env.MYSQL_PASSWORD!,
    database: process.env.MYSQL_DATABASE!,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

function escapeValue(val: any): string {
  if (val === null || val === undefined) return "NULL";
  if (typeof val === "number") return val.toString();
  if (typeof val === "boolean") return val ? "1" : "0";
  if (typeof val === "object") return `'${JSON.stringify(val).replace(/'/g, "''")}'`;
  return `'${val.toString().replace(/'/g, "''")}'`;
}

async function generateSchemaAndData(outputFile: string) {
  console.log("📦 Generating complete SQL dump (schema + data)...");

  const pool = await createPool();
  let sql = "";

  // 1. Add header
  sql += `-- ================================================================\n`;
  sql += `-- Complete MySQL Dump: Schema + Data for kenyadesires\n`;
  sql += `-- Generated: ${new Date().toISOString()}\n`;
  sql += `-- Source: Local MySQL (${process.env.MYSQL_DATABASE})\n`;
  sql += `-- Target: cPanel MySQL\n`;
  sql += `-- ================================================================\n\n`;

  sql += `SET FOREIGN_KEY_CHECKS = 0;\n`;
  sql += `SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";\n`;
  sql += `SET time_zone = "+00:00";\n\n`;

  // 2. Read and add schema from mysql-schema.sql
  const schemaPath = path.resolve("scripts/mysql-schema.sql");
  if (fs.existsSync(schemaPath)) {
    let schemaSQL = fs.readFileSync(schemaPath, "utf-8");
    // Remove comments but keep structure
    schemaSQL = schemaSQL
      .replace(/--.*$/gm, "")
      .replace(/\/\*[\s\S]*?\*\//g, "");
    sql += `-- ================================================================\n`;
    sql += `-- SCHEMA\n`;
    sql += `-- ================================================================\n\n`;
    sql += schemaSQL + "\n\n";
  }

  // 3. Add data for each table
  sql += `-- ================================================================\n`;
  sql += `-- DATA\n`;
  sql += `-- ================================================================\n\n`;

  for (const table of TABLES) {
    console.log(`  📄 Exporting ${table}...`);
    const [rows] = await pool.execute(`SELECT * FROM ${table}`);
    const data = rows as any[];

    if (data.length === 0) {
      sql += `-- Table \`${table}\` is empty\n\n`;
      continue;
    }

    const columns = Object.keys(data[0]);
    const columnList = columns.map((c) => `\`${c}\``).join(", ");

    sql += `-- Data for table \`${table}\` (${data.length} rows)\n`;
    sql += `--\n`;

    // Build INSERT statements in batches of 100 rows
    const batchSize = 100;
    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize);
      const values = batch.map((row) => {
        const rowValues = columns.map((col) => escapeValue(row[col]));
        return `(${rowValues.join(", ")})`;
      });

      // Use INSERT IGNORE for tables with potential duplicate primary keys
      // search_terms uses term as id which can have duplicates
      const insertPrefix = table === "search_terms" 
        ? `INSERT IGNORE INTO \`${table}\` (${columnList}) VALUES\n`
        : `INSERT INTO \`${table}\` (${columnList}) VALUES\n`;
      
      sql += insertPrefix;
      sql += values.join(",\n") + ";\n\n";
    }
  }

  sql += `SET FOREIGN_KEY_CHECKS = 1;\n`;

  // Write to file
  fs.writeFileSync(outputFile, sql);
  console.log(`\n✅ Complete SQL dump written to: ${outputFile}`);
  console.log(`   File size: ${(fs.statSync(outputFile).size / 1024).toFixed(2)} KB`);

  await pool.end();
}

async function main() {
  const args = process.argv.slice(2);
  const outputFile = args.find((a) => a.startsWith("--output="))
    ? args.find((a) => a.startsWith("--output="))!.split("=")[1]
    : "./kenyadesires-complete-dump.sql";

  await generateSchemaAndData(outputFile);
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});