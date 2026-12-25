// scripts/migrate-local-to-production-mongodb.mjs
// Copies all MongoDB collections from local (development) to production.
// Reads local creds from .env.local and production creds from .env.production.
// Run: node --env-file=.env.local scripts/migrate-local-to-production-mongodb.mjs
//   with MONGODB_PROD_URI set from .env.production's MONGODB_CONNECTION_STRING
import fs from "fs";
import path from "path";
import { MongoClient } from "mongodb";

// --- Simple .env parser (no dotenv dependency) ---
function loadEnv(filePath) {
    if (!fs.existsSync(filePath)) return {};
    const text = fs.readFileSync(filePath, "utf-8");
    const env = {};
    for (const line of text.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIndex = trimmed.indexOf("=");
        if (eqIndex === -1) continue;
        const key = trimmed.slice(0, eqIndex).trim();
        let value = trimmed.slice(eqIndex + 1).trim();
        // Strip surrounding quotes
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
            value = value.slice(1, -1);
        }
        env[key] = value;
    }
    return env;
}

const localEnv = loadEnv(path.resolve(process.cwd(), ".env.local"));
const prodEnv = loadEnv(path.resolve(process.cwd(), ".env.production"));

const LOCAL_URI = process.env.MONGODB_URI || localEnv.MONGODB_URI || "mongodb://127.0.0.1:27017";
const LOCAL_DB = process.env.MONGODB_DB || localEnv.MONGODB_DB || "ngonohub_db";

// Production: prefer MONGODB_PROD_URI env var, fall back to MONGODB_CONNECTION_STRING from .env.production
const PROD_URI = process.env.MONGODB_PROD_URI || prodEnv.MONGODB_CONNECTION_STRING;
const PROD_DB = process.env.MONGODB_PROD_DB || prodEnv.MONGODB_DB || "ngonohub_db";

if (!PROD_URI) {
    console.error("ERROR: Production MongoDB URI not found.");
    console.error("Set MONGODB_PROD_URI env var (from .env.production's MONGODB_CONNECTION_STRING).");
    process.exit(1);
}

const COLLECTIONS = [
    "users",
    "videos",
    "categories",
    "comments",
    "playlists",
    "search_terms",
    "support_tickets",
];

async function main() {
    const localClient = new MongoClient(LOCAL_URI);
    const prodClient = new MongoClient(PROD_URI, {
        tlsAllowInvalidCertificates: true,
        serverSelectionTimeoutMS: 30000,
    });

    try {
        await localClient.connect();
        await prodClient.connect();
        console.log("Connected to local and production MongoDB");

        const localDb = localClient.db(LOCAL_DB);
        const prodDb = prodClient.db(PROD_DB);

        for (const name of COLLECTIONS) {
            // Clear production collection for clean migration
            await prodDb.collection(name).deleteMany({});
            console.log(`Cleared production ${name}`);

            const docs = await localDb.collection(name).find({}).toArray();
            console.log(`Read ${docs.length} docs from local ${name}`);

            if (docs.length > 0) {
                await prodDb.collection(name).insertMany(docs, { ordered: false });
                console.log(`Inserted ${docs.length} docs into production ${name}`);
            } else {
                console.log(`No docs to migrate for ${name}`);
            }
        }

        // Verify counts
        console.log("\n=== Verification ===");
        for (const name of COLLECTIONS) {
            const localCount = await localDb.collection(name).countDocuments();
            const prodCount = await prodDb.collection(name).countDocuments();
            const match = localCount === prodCount ? "OK" : "MISMATCH";
            console.log(`${name}: local=${localCount} production=${prodCount} ${match}`);
        }

        console.log("\nMigration complete!");
    } finally {
        await localClient.close();
        await prodClient.close();
    }
}

main().catch((err) => {
    console.error("Migration failed:", err);
    process.exit(1);
});
