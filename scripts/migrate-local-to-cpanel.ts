import mysql from "mysql2/promise";
import * as dotenv from "dotenv";
import * as fs from "fs";
import * as path from "path";

dotenv.config({ path: ".env.local" });

interface DBConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

function getLocalConfig(): DBConfig {
  return {
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER!,
    password: process.env.MYSQL_PASSWORD!,
    database: process.env.MYSQL_DATABASE!,
  };
}

function getCpanelConfig(): DBConfig {
  return {
    host: process.env.CPANEL_MYSQL_HOST!,
    port: Number(process.env.CPANEL_MYSQL_PORT || 3306),
    user: process.env.CPANEL_MYSQL_USER!,
    password: process.env.CPANEL_MYSQL_PASSWORD!,
    database: process.env.CPANEL_MYSQL_DATABASE!,
  };
}

const TABLES = [
  "categories",
  "users",
  "support_tickets",
  "videos",
  "search_terms",
  "comments",
  "playlists",
] as const;

type TableName = (typeof TABLES)[number];

async function createPool(config: DBConfig) {
  return mysql.createPool({
    ...config,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

async function exportTable(pool: mysql.Pool, table: TableName, outputDir: string) {
  console.log(`  📤 Exporting ${table}...`);
  const [rows] = await pool.execute(`SELECT * FROM ${table}`);
  const data = rows as any[];

  const outputPath = path.join(outputDir, `${table}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  console.log(`     ✅ Exported ${data.length} rows to ${outputPath}`);
  return data.length;
}

async function importTable(pool: mysql.Pool, table: TableName, inputDir: string, dryRun: boolean) {
  const inputPath = path.join(inputDir, `${table}.json`);
  if (!fs.existsSync(inputPath)) {
    console.log(`  ⚠️  File not found: ${inputPath}`);
    return { success: 0, failed: 0 };
  }

  console.log(`  📥 Importing ${table}...`);
  const data = JSON.parse(fs.readFileSync(inputPath, "utf-8")) as any[];

  if (data.length === 0) {
    console.log(`     ⚠️  No data to import`);
    return { success: 0, failed: 0 };
  }

  let success = 0;
  let failed = 0;

  for (const row of data) {
    try {
      const columns = Object.keys(row).join(", ");
      const placeholders = Object.keys(row).map(() => "?").join(", ");
      const updates = Object.keys(row)
        .filter((k) => k !== "id")
        .map((k) => `${k} = VALUES(${k})`)
        .join(", ");

      const query = `
        INSERT INTO ${table} (${columns})
        VALUES (${placeholders})
        ON DUPLICATE KEY UPDATE ${updates}
      `;

      const values = Object.values(row).map((v) =>
        v === null || v === undefined ? null : typeof v === "object" ? JSON.stringify(v) : v,
      ) as any[];

      if (!dryRun) {
        await pool.execute(query, values);
      }
      success++;
    } catch (error) {
      failed++;
      console.error(`     ❌ Failed to import row:`, (error as Error).message);
    }
  }

  console.log(`     ✅ Imported ${success} rows, ${failed} failed`);
  return { success, failed };
}

async function exportData(outputDir: string) {
  console.log("📤 Exporting data from local MySQL...");
  const pool = await createPool(getLocalConfig());
  const outputPath = path.resolve(outputDir);

  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
  }

  let totalRows = 0;
  for (const table of TABLES) {
    const count = await exportTable(pool, table, outputPath);
    totalRows += count;
  }

  await pool.end();

  const manifest = {
    exportedAt: new Date().toISOString(),
    tables: TABLES,
    totalRows,
  };
  fs.writeFileSync(path.join(outputPath, "manifest.json"), JSON.stringify(manifest, null, 2));

  console.log(`\n✅ Export complete! Total rows: ${totalRows}`);
  console.log(`   Output directory: ${outputPath}`);
}

async function importData(inputDir: string, dryRun: boolean = false) {
  console.log(`📥 Importing data to cPanel MySQL (dryRun: ${dryRun})...`);
  const pool = await createPool(getCpanelConfig());
  const inputPath = path.resolve(inputDir);

  if (!fs.existsSync(inputPath)) {
    console.error(`❌ Input directory not found: ${inputPath}`);
    await pool.end();
    process.exit(1);
  }

  const manifestPath = path.join(inputPath, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    console.error(`❌ Manifest not found: ${manifestPath}`);
    await pool.end();
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  console.log(`   Manifest: exported at ${manifest.exportedAt}, ${manifest.totalRows} total rows`);

  let totalSuccess = 0;
  let totalFailed = 0;

  for (const table of TABLES) {
    const result = await importTable(pool, table, inputPath, dryRun);
    totalSuccess += result.success;
    totalFailed += result.failed;
  }

  await pool.end();

  console.log(`\n📊 Import Summary:`);
  console.log(`  ✅ Successful: ${totalSuccess}`);
  console.log(`  ❌ Failed: ${totalFailed}`);
}

async function syncData(dryRun: boolean = false) {
  console.log(`🔄 Syncing local → cPanel (dryRun: ${dryRun})...`);

  const localPool = await createPool(getLocalConfig());
  const cpanelPool = await createPool(getCpanelConfig());

  let totalSuccess = 0;
  let totalFailed = 0;

  for (const table of TABLES) {
    console.log(`  🔄 Syncing ${table}...`);
    const [rows] = await localPool.execute(`SELECT * FROM ${table}`);
    const data = rows as any[];

    if (data.length === 0) {
      console.log(`     ⚠️  No data to sync`);
      continue;
    }

    let success = 0;
    let failed = 0;

    for (const row of data) {
      try {
        const columns = Object.keys(row).join(", ");
        const placeholders = Object.keys(row).map(() => "?").join(", ");
        const updates = Object.keys(row)
          .filter((k) => k !== "id")
          .map((k) => `${k} = VALUES(${k})`)
          .join(", ");

        const query = `
          INSERT INTO ${table} (${columns})
          VALUES (${placeholders})
          ON DUPLICATE KEY UPDATE ${updates}
        `;

        const values = Object.values(row).map((v) =>
          v === null || v === undefined ? null : typeof v === "object" ? JSON.stringify(v) : v,
        ) as any[];

        if (!dryRun) {
          await cpanelPool.execute(query, values);
        }
        success++;
      } catch (error) {
        failed++;
        console.error(`     ❌ Failed to sync row:`, (error as Error).message);
      }
    }

    totalSuccess += success;
    totalFailed += failed;
    console.log(`     ✅ Synced ${success} rows, ${failed} failed`);
  }

  await localPool.end();
  await cpanelPool.end();

  console.log(`\n📊 Sync Summary:`);
  console.log(`  ✅ Successful: ${totalSuccess}`);
  console.log(`  ❌ Failed: ${totalFailed}`);
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const dryRun = args.includes("--dry-run");
  const dirArg = args.find((a) => a.startsWith("--dir="));
  const dir = dirArg ? dirArg.split("=")[1] : "./migration-data";

  if (!command || !["export", "import", "sync"].includes(command)) {
    console.log(`
Usage: npx ts-node scripts/migrate-local-to-cpanel.ts <command> [options]

Commands:
  export          Export data from local MySQL to JSON files
  import          Import data from JSON files to cPanel MySQL
  sync            Direct sync from local MySQL to cPanel MySQL

Options:
  --dry-run       Run without making changes
  --dir=<path>    Directory for export/import (default: ./migration-data)

Environment variables required for cPanel:
  CPANEL_MYSQL_HOST
  CPANEL_MYSQL_PORT
  CPANEL_MYSQL_USER
  CPANEL_MYSQL_PASSWORD
  CPANEL_MYSQL_DATABASE
`);
    process.exit(1);
  }

  if ((command === "import" || command === "sync") && !process.env.CPANEL_MYSQL_HOST) {
    console.error("❌ CPANEL_MYSQL_HOST not set in environment");
    process.exit(1);
  }

  try {
    switch (command) {
      case "export":
        await exportData(dir);
        break;
      case "import":
        await importData(dir, dryRun);
        break;
      case "sync":
        await syncData(dryRun);
        break;
    }
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

main();