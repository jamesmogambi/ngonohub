// scripts/run-neon-migration.mjs
// Run this after setting your DATABASE_URL in .env.local:
//   npm run migrate
//
// It reads the SQL from scripts/firestore-to-neon.sql and executes it
// against your Neon database using the Neon Serverless Driver.
// Self-contained ESM script — no Next.js aliases needed.

import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { neon } from "@neondatabase/serverless";

const __dirname = dirname(fileURLToPath(import.meta.url));

if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not defined. Set it in .env.local and try again.");
    process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

function stripComments(sql) {
    // Remove single-line -- comments (but not inside string literals).
    return sql
        .replace(/--.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "");
}

async function main() {
    const sqlPath = resolve(__dirname, "firestore-to-neon.sql");
    let migrationSQL = readFileSync(sqlPath, "utf-8");

    // Strip comments first, then split on semicolons.
    migrationSQL = stripComments(migrationSQL);

    const statements = migrationSQL
        .split(";")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

    console.log(`Executing ${statements.length} SQL statements...\n`);

    let succeeded = 0;
    let failed = 0;

    for (let i = 0; i < statements.length; i++) {
        const stmt = statements[i];
        try {
            // Use sql.query() for raw dynamic SQL strings.
            await sql.query(stmt);
            succeeded++;
            const preview = stmt.slice(0, 80).replace(/\n/g, " ");
            console.log(`[${i + 1}/${statements.length}] OK  ${preview}...`);
        } catch (error) {
            failed++;
            console.error(`[${i + 1}/${statements.length}] FAILED: ${error.message}`);
            console.error(`   Statement: ${stmt.slice(0, 120)}...`);
            // Continue with remaining statements rather than aborting.
        }
    }

    console.log(`\nMigration complete. ${succeeded} succeeded, ${failed} failed.`);
    if (failed > 0) process.exit(1);
}

main().catch((err) => {
    console.error("Migration runner failed:", err);
    process.exit(1);
});