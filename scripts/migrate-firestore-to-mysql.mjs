// scripts/migrate-firestore-to-mysql.mjs
// Transfers data from Firestore collections to MySQL tables.
// Run: npm run transfer:mysql
//
// Reads all documents from Firestore collections and inserts them into
// the corresponding MySQL tables defined in scripts/mysql-schema.sql.
//
// Requires environment variables (set in .env.development):
//   ADMIN_PROJECT_ID, ADMIN_CLIENT_EMAIL, ADMIN_PRIVATE_KEY
//   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
//   MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE

import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { Timestamp } from "firebase-admin/firestore";
import mysql from "mysql2/promise";

// ---------------------------------------------------------------------------
// Environment validation
// ---------------------------------------------------------------------------

const requiredAdminVars = [
    "ADMIN_PROJECT_ID",
    "ADMIN_CLIENT_EMAIL",
    "ADMIN_PRIVATE_KEY",
    "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
];

for (const varName of requiredAdminVars) {
    if (!process.env[varName]) {
        console.error(`❌ Missing required env var: ${varName}`);
        process.exit(1);
    }
}

const requiredMysqlVars = ["MYSQL_HOST", "MYSQL_PORT", "MYSQL_USER", "MYSQL_PASSWORD", "MYSQL_DATABASE"];
for (const varName of requiredMysqlVars) {
    if (!process.env[varName]) {
        console.error(`❌ Missing required env var: ${varName}`);
        console.error(
            "Set MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE in your .env files.",
        );
        process.exit(1);
    }
}

// ---------------------------------------------------------------------------
// Firebase Admin initialization
// ---------------------------------------------------------------------------

let adminApp;
if (!getApps().length) {
    const privateKey = process.env.ADMIN_PRIVATE_KEY
        .replace(/\\n/g, "\n")
        .replace(/"/g, "");

    adminApp = initializeApp({
        credential: cert({
            projectId: process.env.ADMIN_PROJECT_ID,
            clientEmail: process.env.ADMIN_CLIENT_EMAIL,
            privateKey,
        }),
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
    console.log("✅ Firebase Admin initialized");
} else {
    adminApp = getApps()[0];
    console.log("✅ Using existing Firebase Admin instance");
}

const adminDb = getFirestore(adminApp);

// ---------------------------------------------------------------------------
// MySQL connection
// ---------------------------------------------------------------------------

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// ---------------------------------------------------------------------------
// Utility functions
// ---------------------------------------------------------------------------

function serializeFirestoreValue(value) {
    if (value instanceof Timestamp) {
        return value.toDate().toISOString();
    }
    if (value instanceof Date) {
        return value.toISOString();
    }
    if (Array.isArray(value)) {
        return value.map(serializeFirestoreValue);
    }
    if (value && typeof value === "object" && !Array.isArray(value)) {
        const serialized = {};
        for (const [key, val] of Object.entries(value)) {
            serialized[key] = serializeFirestoreValue(val);
        }
        return serialized;
    }
    return value;
}

function toMySqlArray(arr) {
    if (!arr || !Array.isArray(arr)) return [];
    return JSON.stringify(arr.map(String));
}

function toJson(value) {
    if (value === undefined || value === null) return null;
    return JSON.stringify(value);
}

function toISODate(value) {
    if (value instanceof Timestamp) return value.toDate().toISOString();
    if (value instanceof Date) return value.toISOString();
    if (value) return String(value);
    return null;
}

function emptyStrToNull(value) {
    if (value === undefined || value === null || value === "") return null;
    return value;
}

// ---------------------------------------------------------------------------
// Collection configurations
//
// Firestore field names (camelCase) → SQL column names (snake_case)
// ---------------------------------------------------------------------------

const collections = [
    // ---- categories -------------------------------------------------------
    {
        firestoreName: "categories",
        tableName: "categories",
        columns: ["id", "name", "thumbnail", "created_at", "updated_at"],
        fetchAll: async () => (await adminDb.collection("categories").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                name: d.name,
                thumbnail: emptyStrToNull(d.thumbnail),
                created_at: toISODate(d.createdAt) || new Date().toISOString(),
                updated_at: toISODate(d.updatedAt) || new Date().toISOString(),
            };
        },
    },
    // ---- users ------------------------------------------------------------
    {
        firestoreName: "users",
        tableName: "users",
        columns: [
            "id", "uid", "username", "date_of_birth", "gender", "country",
            "city", "relationship", "sexual_orientation", "website",
            "education", "about", "watch_later", "watch_history", "favorites",
            "created_at", "updated_at",
        ],
        fetchAll: async () => (await adminDb.collection("users").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                uid: d.uid,
                username: d.username,
                date_of_birth: d.dateOfBirth ? toISODate(d.dateOfBirth) : null,
                gender: emptyStrToNull(d.gender),
                country: emptyStrToNull(d.country),
                city: emptyStrToNull(d.city),
                relationship: emptyStrToNull(d.relationship),
                sexual_orientation: emptyStrToNull(d.sexualOrientation),
                website: emptyStrToNull(d.website),
                education: emptyStrToNull(d.education),
                about: emptyStrToNull(d.about),
                watch_later: toMySqlArray(d.watchLater),
                watch_history: toMySqlArray(d.watchHistory),
                favorites: toMySqlArray(d.favorites),
                created_at: toISODate(d.createdAt) || new Date().toISOString(),
                updated_at: toISODate(d.updatedAt) || new Date().toISOString(),
            };
        },
    },
    // ---- support_tickets --------------------------------------------------
    {
        firestoreName: "support_tickets",
        tableName: "support_tickets",
        columns: ["id", "subject", "email", "message", "file_url", "file_name", "created_at", "status"],
        fetchAll: async () => (await adminDb.collection("support_tickets").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                subject: d.subject,
                email: d.email,
                message: d.message,
                file_url: emptyStrToNull(d.fileUrl),
                file_name: emptyStrToNull(d.fileName),
                created_at: toISODate(d.createdAt) || new Date().toISOString(),
                status: d.status || "new",
            };
        },
    },
    // ---- videos -----------------------------------------------------------
    {
        firestoreName: "videos",
        tableName: "videos",
        columns: [
            "id", "video_id", "title", "source_url", "thumbnail", "views",
            "likes", "dislikes", "duration", "video_quality", "uploader",
            "categories", "pornstars", "tags", "user_likes", "user_dislikes",
            "comments", "created_at", "updated_at", "mux_asset_id",
            "mux_playback_id", "mux_duration", "mux_status",
            "mux_aspect_ratio", "mux_resolution",
        ],
        fetchAll: async () => (await adminDb.collection("videos").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                video_id: d.videoId,
                title: d.title,
                source_url: d.sourceUrl,
                thumbnail: emptyStrToNull(d.thumbnail),
                views: d.views ?? 0,
                likes: d.likes ?? 0,
                dislikes: d.dislikes ?? 0,
                duration: emptyStrToNull(d.duration),
                video_quality: emptyStrToNull(d.videoQuality),
                uploader: emptyStrToNull(d.uploader),
                categories: toMySqlArray(d.categories),
                pornstars: toMySqlArray(d.pornstars),
                tags: toMySqlArray(d.tags),
                user_likes: toMySqlArray(d.userLikes),
                user_dislikes: toMySqlArray(d.userDislikes),
                comments: toJson(d.comments || []),
                created_at: d.createdAt ? toISODate(d.createdAt) : null,
                updated_at: d.updatedAt ? toISODate(d.updatedAt) : null,
                mux_asset_id: emptyStrToNull(d.muxAssetId),
                mux_playback_id: emptyStrToNull(d.muxPlaybackId),
                mux_duration: d.muxDuration ?? null,
                mux_status: emptyStrToNull(d.muxStatus),
                mux_aspect_ratio: emptyStrToNull(d.muxAspectRatio),
                mux_resolution: emptyStrToNull(d.muxResolution),
            };
        },
    },
    // ---- search_terms -----------------------------------------------------
    {
        firestoreName: "search_terms",
        tableName: "search_terms",
        columns: ["id", "term", "normalized_term", "count", "last_searched_at"],
        fetchAll: async () => (await adminDb.collection("search_terms").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                term: d.term,
                normalized_term: d.normalizedTerm || d.term,
                count: d.count ?? 0,
                last_searched_at: d.lastSearchedAt ? toISODate(d.lastSearchedAt) : null,
            };
        },
    },
    // ---- comments ---------------------------------------------------------
    {
        firestoreName: "comments",
        tableName: "comments",
        columns: ["id", "user_id", "video_id", "text", "likes", "dislikes", "created_at", "updated_at"],
        fetchAll: async () => (await adminDb.collection("comments").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                user_id: d.userId,
                video_id: d.videoId,
                text: d.text,
                likes: toMySqlArray(d.likes),
                dislikes: toMySqlArray(d.dislikes),
                created_at: d.createdAt ? toISODate(d.createdAt) : null,
                updated_at: d.updatedAt ? toISODate(d.updatedAt) : null,
            };
        },
    },
    // ---- playlists --------------------------------------------------------
    {
        firestoreName: "playlists",
        tableName: "playlists",
        columns: ["id", "title", "description", "user_id", "videos", "created_at", "updated_at"],
        fetchAll: async () => (await adminDb.collection("playlists").get()).docs,
        toRow: (doc) => {
            const d = doc.data();
            return {
                id: doc.id,
                title: d.title,
                description: d.description || "",
                user_id: d.userId,
                videos: toMySqlArray(d.videos),
                created_at: toISODate(d.createdAt) || new Date().toISOString(),
                updated_at: toISODate(d.updatedAt) || new Date().toISOString(),
            };
        },
    },
];

// ---------------------------------------------------------------------------
// Transfer logic
// ---------------------------------------------------------------------------

function buildInsertSql(tableName, columns) {
    const columnsStr = columns.join(", ");
    return `INSERT INTO ${tableName} (${columnsStr}) VALUES`;
}

async function transferCollection(config, batchSize = 50) {
    const stats = {
        collection: config.firestoreName,
        fetched: 0,
        inserted: 0,
        failed: 0,
        duration: 0,
    };

    console.log(`\n📥 Fetching from Firestore: ${config.firestoreName}...`);
    const fetchStart = Date.now();
    const docs = await config.fetchAll();
    stats.fetched = docs.length;
    console.log(`   Found ${docs.length} documents`);

    if (docs.length === 0) {
        stats.duration = Date.now() - fetchStart;
        console.log(`   ⏭️  No documents to insert`);
        return stats;
    }

    console.log(`   Inserting into MySQL: ${config.tableName}...`);
    const numColumns = config.columns.length;
    let inserted = 0;
    let failed = 0;

    for (let i = 0; i < docs.length; i += batchSize) {
        const batch = docs.slice(i, i + batchSize);
        try {
            const rows = batch.map((doc) => {
                const row = config.toRow(doc);
                const transformed = {};
                for (const key of config.columns) {
                    transformed[key] = serializeFirestoreValue(row[key]);
                }
                return transformed;
            });

            const valueSets = [];
            const values = [];

            for (let j = 0; j < rows.length; j++) {
                const row = rows[j];
                const placeholders = config.columns.map((_, idx) => {
                    return `?`;
                });
                valueSets.push(`(${placeholders.join(", ")})`);
                for (const col of config.columns) {
                    values.push(row[col] ?? null);
                }
            }

            const columnsStr = config.columns.join(", ");
            const batchSql = `${buildInsertSql(config.tableName, config.columns)} ${valueSets.join(", ")} ON DUPLICATE KEY UPDATE id = id`;

            await pool.execute(batchSql, values);
            inserted += batch.length;
        } catch (error) {
            failed += batch.length;
            console.error(`   ❌ Batch ${Math.floor(i / batchSize) + 1} failed: ${error.message}`);

            // Retry individual rows for this batch
            for (const doc of batch) {
                try {
                    const row = config.toRow(doc);
                    const transformed = {};
                    for (const key of config.columns) {
                        transformed[key] = serializeFirestoreValue(row[key]);
                    }

                    const rowValues = config.columns.map((col) => transformed[col] ?? null);
                    const placeholders = config.columns.map(() => `?`).join(", ");
                    const singleSql = `INSERT INTO ${config.tableName} (${config.columns.join(", ")}) VALUES (${placeholders}) ON DUPLICATE KEY UPDATE id = id`;

                    await pool.execute(singleSql, rowValues);
                    inserted++;
                    failed--;
                } catch (singleError) {
                    failed++;
                    console.error(`   ❌ Row ${doc.id} failed: ${singleError.message}`);
                }
            }
        }
    }

    stats.inserted = inserted;
    stats.failed = failed;
    stats.duration = Date.now() - fetchStart;

    console.log(
        `   ✅ Inserted: ${inserted}, Failed: ${failed} (${stats.duration}ms)`,
    );

    return stats;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
    console.log("========================================");
    console.log("  Firestore → MySQL Data Transfer");
    console.log("========================================");
    console.log(`Started at: ${new Date().toISOString()}`);

    const allStats = [];
    let totalInserted = 0;
    let totalFailed = 0;

    for (const config of collections) {
        const stats = await transferCollection(config, 50);
        allStats.push(stats);
        totalInserted += stats.inserted;
        totalFailed += stats.failed;
    }

    console.log("\n========================================");
    console.log("  Transfer Summary");
    console.log("========================================");

    for (const stat of allStats) {
        const statusIcon = stat.failed > 0 ? "⚠️" : "✅";
        console.log(
            `  ${statusIcon} ${stat.collection.padEnd(20)} fetched: ${String(stat.fetched).padStart(4)}, inserted: ${String(stat.inserted).padStart(4)}, failed: ${String(stat.failed).padStart(3)}`,
        );
    }

    console.log("----------------------------------------");
    console.log(`  Total: inserted ${totalInserted}, failed ${totalFailed}`);
    console.log(`  Completed at: ${new Date().toISOString()}`);
    console.log("========================================\n");

    await pool.end();

    if (totalFailed > 0) {
        console.error("⚠️  Some records failed to transfer. Check logs above.");
        process.exit(1);
    }

    console.log("🎉 All data transferred successfully!");
}

main().catch((err) => {
    console.error("Transfer failed:", err);
    process.exit(1);
});
