import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore, Firestore, QueryDocumentSnapshot, Timestamp } from "firebase-admin/firestore";
import type { App } from "firebase-admin/app";
import mysql from "mysql2/promise";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.development" });

const COLLECTIONS = [
  "categories",
  "users",
  "support_tickets",
  "videos",
  "search_terms",
  "comments",
  "playlists",
] as const;

type CollectionName = (typeof COLLECTIONS)[number];

interface MigrationConfig {
  batchSize: number;
  dryRun: boolean;
  collections: string[];
}

const DEFAULT_CONFIG: MigrationConfig = {
  batchSize: 500,
  dryRun: false,
  collections: [...COLLECTIONS],
};

function initializeFirebaseAdmin(): Firestore {
  if (!getApps().length) {
    const privateKey = process.env.ADMIN_PRIVATE_KEY
      ? process.env.ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n").replace(/"/g, "")
      : undefined;

    if (!privateKey) {
      throw new Error("ADMIN_PRIVATE_KEY is missing!");
    }

    initializeApp({
      credential: cert({
        projectId: process.env.ADMIN_PROJECT_ID,
        clientEmail: process.env.ADMIN_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
  }

  return getFirestore();
}

function createMySQLPool() {
  return mysql.createPool({
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

function convertTimestamp(ts: any): string | null {
  if (!ts) return null;
  if (ts instanceof Timestamp) return ts.toDate().toISOString().slice(0, 19).replace("T", " ");
  if (ts._seconds) return new Date(ts._seconds * 1000).toISOString().slice(0, 19).replace("T", " ");
  if (typeof ts === "string") {
    const date = new Date(ts);
    if (isNaN(date.getTime())) return null;
    return ts.includes("T") ? ts.slice(0, 19).replace("T", " ") : ts;
  }
  if (ts instanceof Date) {
    if (isNaN(ts.getTime())) return null;
    return ts.toISOString().slice(0, 19).replace("T", " ");
  }
  return null;
}

function toJSON(val: unknown): string {
  if (val === undefined || val === null) return "[]";
  if (Array.isArray(val)) return JSON.stringify(val);
  return JSON.stringify([val]);
}

function toMySQLValue(val: unknown): any {
  if (Array.isArray(val)) return JSON.stringify(val);
  if (val !== undefined && val !== null) return val;
  return null;
}

async function migrateCollection(
  db: Firestore,
  pool: mysql.Pool,
  collectionName: string,
  batchSize: number,
  dryRun: boolean,
) {
  console.log(`\n📦 Migrating collection: ${collectionName}`);
  const snapshot = await db.collection(collectionName).get();
  const docs = snapshot.docs;

  if (docs.length === 0) {
    console.log(`  ⚠️  No documents found in ${collectionName}`);
    return { success: 0, failed: 0, skipped: 0 };
  }

  console.log(`  📄 Found ${docs.length} documents`);

  let success = 0;
  let failed = 0;

  for (let i = 0; i < docs.length; i += batchSize) {
    const batch = docs.slice(i, i + batchSize);

    for (const doc of batch) {
      try {
        await migrateDocument(pool, collectionName, doc, dryRun);
        success++;
      } catch (error) {
        failed++;
        console.error(`  ❌ Failed to migrate ${collectionName}/${doc.id}:`, (error as Error).message);
      }
    }

    console.log(`  ✅ Progress: ${Math.min(i + batchSize, docs.length)}/${docs.length}`);
  }

  return { success, failed, skipped: 0 };
}

async function migrateDocument(
  pool: mysql.Pool,
  collectionName: string,
  doc: QueryDocumentSnapshot,
  dryRun: boolean,
) {
  const data = doc.data();
  const id = doc.id;

  switch (collectionName) {
    case "categories": {
      const query = `
        INSERT INTO categories (id, name, thumbnail, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          name = VALUES(name),
          thumbnail = VALUES(thumbnail),
          updated_at = VALUES(updated_at)
      `;
      const params = [
        id,
        data.name,
        data.thumbnail || null,
        convertTimestamp(data.createdAt),
        convertTimestamp(data.updatedAt),
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "users": {
      const query = `
        INSERT INTO users (id, uid, username, date_of_birth, gender, country, city, relationship, sexual_orientation, website, education, about, watch_later, watch_history, favorites, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          uid = VALUES(uid),
          username = VALUES(username),
          date_of_birth = VALUES(date_of_birth),
          gender = VALUES(gender),
          country = VALUES(country),
          city = VALUES(city),
          relationship = VALUES(relationship),
          sexual_orientation = VALUES(sexual_orientation),
          website = VALUES(website),
          education = VALUES(education),
          about = VALUES(about),
          watch_later = VALUES(watch_later),
          watch_history = VALUES(watch_history),
          favorites = VALUES(favorites),
          updated_at = VALUES(updated_at)
      `;
      const params = [
        id,
        data.uid,
        data.username,
        data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().slice(0, 10) : null,
        data.gender || null,
        data.country || null,
        data.city || null,
        data.relationship || null,
        data.sexualOrientation || null,
        data.website || null,
        data.education || null,
        data.about || null,
        toJSON(data.watchLater),
        toJSON(data.watchHistory),
        toJSON(data.favorites),
        convertTimestamp(data.createdAt),
        convertTimestamp(data.updatedAt),
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "support_tickets": {
      const query = `
        INSERT INTO support_tickets (id, subject, email, message, file_url, file_name, created_at, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          subject = VALUES(subject),
          email = VALUES(email),
          message = VALUES(message),
          file_url = VALUES(file_url),
          file_name = VALUES(file_name),
          status = VALUES(status)
      `;
      const params = [
        id,
        data.subject,
        data.email,
        data.message,
        data.fileUrl || null,
        data.fileName || null,
        convertTimestamp(data.createdAt),
        data.status || "new",
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "videos": {
      const query = `
        INSERT INTO videos (id, video_id, title, source_url, thumbnail, views, likes, dislikes, duration, video_quality, uploader, categories, pornstars, tags, user_likes, user_dislikes, comments, created_at, updated_at, mux_asset_id, mux_playback_id, mux_duration, mux_status, mux_aspect_ratio, mux_resolution)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          video_id = VALUES(video_id),
          title = VALUES(title),
          source_url = VALUES(source_url),
          thumbnail = VALUES(thumbnail),
          views = VALUES(views),
          likes = VALUES(likes),
          dislikes = VALUES(dislikes),
          duration = VALUES(duration),
          video_quality = VALUES(video_quality),
          uploader = VALUES(uploader),
          categories = VALUES(categories),
          pornstars = VALUES(pornstars),
          tags = VALUES(tags),
          user_likes = VALUES(user_likes),
          user_dislikes = VALUES(user_dislikes),
          comments = VALUES(comments),
          updated_at = VALUES(updated_at),
          mux_asset_id = VALUES(mux_asset_id),
          mux_playback_id = VALUES(mux_playback_id),
          mux_duration = VALUES(mux_duration),
          mux_status = VALUES(mux_status),
          mux_aspect_ratio = VALUES(mux_aspect_ratio),
          mux_resolution = VALUES(mux_resolution)
      `;
      const params = [
        id,
        data.videoId,
        data.title,
        data.sourceUrl,
        data.thumbnail || null,
        data.views || 0,
        data.likes || 0,
        data.dislikes || 0,
        data.duration || null,
        data.videoQuality || null,
        data.uploader || null,
        toJSON(data.categories),
        toJSON(data.pornstars),
        toJSON(data.tags),
        toJSON(data.userLikes),
        toJSON(data.userDislikes),
        toJSON(data.comments),
        convertTimestamp(data.createdAt),
        convertTimestamp(data.updatedAt),
        data.muxAssetId || null,
        data.muxPlaybackId || null,
        data.muxDuration || null,
        data.muxStatus || null,
        data.muxAspectRatio || null,
        data.muxResolution || null,
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "search_terms": {
      const query = `
        INSERT INTO search_terms (id, term, normalized_term, count, last_searched_at)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          term = VALUES(term),
          normalized_term = VALUES(normalized_term),
          count = VALUES(count),
          last_searched_at = VALUES(last_searched_at)
      `;
      const params = [
        id,
        data.term,
        data.normalizedTerm,
        data.count || 0,
        convertTimestamp(data.lastSearchedAt),
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "comments": {
      const query = `
        INSERT INTO comments (id, user_id, video_id, text, likes, dislikes, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          user_id = VALUES(user_id),
          video_id = VALUES(video_id),
          text = VALUES(text),
          likes = VALUES(likes),
          dislikes = VALUES(dislikes),
          updated_at = VALUES(updated_at)
      `;
      const params = [
        id,
        data.userId,
        data.videoId,
        data.text,
        toJSON(data.likes),
        toJSON(data.dislikes),
        convertTimestamp(data.createdAt),
        convertTimestamp(data.updatedAt),
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    case "playlists": {
      const query = `
        INSERT INTO playlists (id, title, description, user_id, videos, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          title = VALUES(title),
          description = VALUES(description),
          user_id = VALUES(user_id),
          videos = VALUES(videos),
          updated_at = VALUES(updated_at)
      `;
      const params = [
        id,
        data.title,
        data.description || null,
        data.userId,
        toJSON(data.videos),
        convertTimestamp(data.createdAt),
        convertTimestamp(data.updatedAt),
      ];
      if (!dryRun) await pool.execute(query, params);
      break;
    }

    default:
      console.log(`  ⚠️  Unknown collection: ${collectionName}`);
  }
}

async function verifyMigration(pool: mysql.Pool) {
  console.log("\n🔍 Verifying migration...");
  const tables = ["categories", "videos", "playlists", "search_terms", "comments", "users", "support_tickets"];
  for (const table of tables) {
    const [rows] = await pool.execute(`SELECT COUNT(*) as count FROM ${table}`);
    console.log(`  ${table}: ${(rows as any[])[0].count} rows`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const collectionsArg = args.find((a) => a.startsWith("--collections="));
  const collections = collectionsArg
    ? collectionsArg.split("=")[1].split(",")
    : DEFAULT_CONFIG.collections;

  console.log("🚀 Starting Firestore → MySQL migration");
  console.log(`   Dry run: ${dryRun}`);
  console.log(`   Collections: ${collections.join(", ")}`);

  if (!process.env.ADMIN_PROJECT_ID || !process.env.ADMIN_CLIENT_EMAIL || !process.env.ADMIN_PRIVATE_KEY) {
    console.error("❌ Missing Firebase Admin credentials in .env.local");
    process.exit(1);
  }

  if (!process.env.MYSQL_USER || !process.env.MYSQL_PASSWORD || !process.env.MYSQL_DATABASE) {
    console.error("❌ Missing MySQL credentials in .env.local");
    process.exit(1);
  }

  const db = initializeFirebaseAdmin();
  const pool = createMySQLPool();

  try {
    let totalSuccess = 0;
    let totalFailed = 0;

    for (const collection of collections) {
      const result = await migrateCollection(db, pool, collection, DEFAULT_CONFIG.batchSize, dryRun);
      totalSuccess += result.success;
      totalFailed += result.failed;
    }

    console.log("\n📊 Migration Summary:");
    console.log(`  ✅ Successful: ${totalSuccess}`);
    console.log(`  ❌ Failed: ${totalFailed}`);

    if (!dryRun) {
      await verifyMigration(pool);
    }

    await pool.end();
    console.log("\n✅ Migration complete!");
  } catch (error) {
    console.error("❌ Migration failed:", error);
    await pool.end();
    process.exit(1);
  }
}

main();