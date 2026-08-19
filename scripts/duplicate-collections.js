#!/usr/bin/env node --no-warnings
/*
 * Duplicate ALL Firestore collections from this app's SOURCE project to the
 * DESTINATION project.
 *
 *   SOURCE creds  -> .env.development   (ADMIN_PROJECT_ID / ADMIN_CLIENT_EMAIL / ADMIN_PRIVATE_KEY)
 *   DEST   creds  -> .env.backup        (BACKUP_FIREBASE_CLIENT_EMAIL / BACKUP_FIREBASE_PRIVATE_KEY)
 *
 * Usage:
 *   node scripts/duplicate-collections.js                       # copy every collection
 *   node scripts/duplicate-collections.js --dry-run            # list + count only (NO writes)
 *   node scripts/duplicate-collections.js --collections=videos,users
 *   node scripts/duplicate-collections.js --start-after=videos # resume after a collection
 *   node scripts/duplicate-collections.js --source-env=.env.production
 *
 * Notes:
 *   - Source docs are mirrored to the destination with the SAME document IDs,
 *     overwriting any existing destination data with the same ID (set semantics).
 *   - Subcollections of every document are copied recursively.
 *   - Server timestamps / GeoPoints / References are preserved (copied as-is).
 *   - Run with --dry-run first. This writes real data to your DEST project.
 *   - Security rules and Firestore indexes are NOT copied (manage them separately).
 *   - Firebase Storage files are NOT copied (this is Firestore-only).
 */
"use strict";

const fs = require("fs");
const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

const BATCH_SIZE = 500;
const MAX_DEPTH = 10;

/* -------------------- minimal .env parser (no dotenv dependency) -------------------- */
function parseEnv(file) {
    const out = Object.create(null);
    if (!fs.existsSync(file)) return out;
    const raw = fs.readFileSync(file, "utf8");
    for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const m = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
        if (!m) continue;
        let val = m[2];
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        out[m[1]] = val;
    }
    return out;
}

function normalizePrivateKey(key) {
    if (!key) return undefined;
    return key.replace(/\\n/g, "\n").replace(/"/g, "");
}

// firebase-adminsdk-fbsvc@xxx-kenyadesires.iam.gserviceaccount.com  ->  xxx-kenyadesires
function projectFromClientEmail(clientEmail) {
    const after = clientEmail && clientEmail.split("@")[1];
    return after ? after.split(".")[0] : undefined;
}

function must(name, value, where) {
    if (!value) throw new Error(`Missing ${name} in ${where}.`);
}

/* -------------------- CLI args -------------------- */
const opts = {
    dryRun: false,
    collections: [],
    startAfter: null,
    sourceEnv: ".env.development",
};
for (let i = 2; i < process.argv.length; i++) {
    const a = process.argv[i];
    if (a === "--dry-run") opts.dryRun = true;
    else if (a.startsWith("--collections=")) opts.collections = a.slice("--collections=".length).split(",").filter(Boolean);
    else if (a.startsWith("--start-after=")) opts.startAfter = a.slice("--start-after=".length);
    else if (a.startsWith("--source-env=")) opts.sourceEnv = a.slice("--source-env=".length);
    else if (a === "-h" || a === "--help") {
        console.log("Usage: node scripts/duplicate-collections.js [--dry-run] [--collections=a,b] [--start-after=col] [--concurrency=N] [--source-env=.env.development]");
        process.exit(0);
    }
}

/* -------------------- connect SOURCE + DEST -------------------- */
const sourceEnv = parseEnv(opts.sourceEnv);
const destEnv = parseEnv(".env.backup");

const srcCred = {
    projectId: sourceEnv.ADMIN_PROJECT_ID || sourceEnv.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    clientEmail: sourceEnv.ADMIN_CLIENT_EMAIL,
    privateKey: normalizePrivateKey(sourceEnv.ADMIN_PRIVATE_KEY),
};
must("ADMIN_PROJECT_ID", srcCred.projectId, opts.sourceEnv);
must("ADMIN_CLIENT_EMAIL", srcCred.clientEmail, opts.sourceEnv);
must("ADMIN_PRIVATE_KEY", srcCred.privateKey, opts.sourceEnv);

const dstClientEmail = destEnv.BACKUP_FIREBASE_CLIENT_EMAIL;
let dstProjectId = destEnv.BACKUP_FIREBASE_PROJECT_ID;
// .env.backup ships a malformed PROJECT_ID (= auth_domain). Derive the real one.
if (!dstProjectId || dstProjectId.includes(".firebaseapp.com") || dstProjectId.includes(".firebasestorage")) {
    if (!opts.dryRun) console.warn(`[warn] DEST BACKUP_FIREBASE_PROJECT_ID ("${dstProjectId}") looks malformed; deriving from client_email.`);
    dstProjectId = projectFromClientEmail(dstClientEmail) || dstProjectId;
}
const dstCred = {
    projectId: dstProjectId,
    clientEmail: dstClientEmail,
    privateKey: normalizePrivateKey(destEnv.BACKUP_FIREBASE_PRIVATE_KEY),
};
must("BACKUP_FIREBASE_CLIENT_EMAIL", dstCred.clientEmail, ".env.backup");
must("BACKUP_FIREBASE_PRIVATE_KEY", dstCred.privateKey, ".env.backup");
must("BACKUP_FIREBASE_PROJECT_ID", dstCred.projectId, ".env.backup (or derived from client_email)");

console.log(`[config] SOURCE project : ${srcCred.projectId}`);
console.log(`[config] DEST   project : ${dstProjectId}  (clientEmail: ${dstClientEmail})`);

const srcApp = initializeApp({ credential: cert(srcCred) });
const dstApp = initializeApp({ credential: cert(dstCred) }, "destBackup");
const srcDb = getFirestore();
const dstDb = getFirestore(dstApp);

/* -------------------- operations -------------------- */
async function listTopLevelCollections(db) {
    return db.listCollections();
}

async function countDocs(col) {
    const snap = await col.count().get();
    return snap.data().count || 0;
}

async function copyCollection(srcCol, dstCol, depth) {
    if (depth > MAX_DEPTH) {
        console.log(`  [skip] depth>${MAX_DEPTH} : ${srcCol.path}`);
        return 0;
    }
    const name = srcCol.path;
    let total = 0;
    let last = null;
    while (true) {
        let q = srcCol.orderBy("__name__").limit(BATCH_SIZE);
        if (last) q = q.startAfter(last);
        const snap = await q.get();
        if (snap.empty) break;

        if (!opts.dryRun) {
            const batch = dstDb.batch();
            for (const doc of snap.docs) batch.set(dstCol.doc(doc.id), doc.data());
            await batch.commit();
        }

        const subs = [];
        for (const doc of snap.docs) {
            const refs = await doc.ref.listCollections();
            for (const s of refs) subs.push([s, dstCol.doc(doc.id).collection(s.id)]);
        }
        for (const [sSrc, sDst] of subs) {
            total += await copyCollection(sSrc, sDst, depth + 1);
        }

        total += snap.size;
        console.log(`  [${name}] ${opts.dryRun ? "would copy" : "copied"} ${snap.size} doc(s)${opts.dryRun ? "" : " (committed)"}`);
        last = snap.docs[snap.docs.length - 1];
        if (snap.size < BATCH_SIZE) break;
    }
    return total;
}

(async () => {
    try {
        // 1) enumerate source collections (read-only)
        const cols = await listTopLevelCollections(srcDb);

        // 2) pre-flight DEST (read-only): warn in dry-run, require for an actual copy
        try {
            await dstDb.listCollections();
        } catch (e) {
            const reason = (e && e.message) || String(e);
            console.warn(`[warn] DEST project "${dstProjectId}" is unreachable: ${reason}`);
            if (!opts.dryRun) {
                throw new Error(`DEST "${dstProjectId}" must have the Cloud Firestore API enabled and a database created. Original error: ${reason}`);
            }
        }

        const ordered = cols.sort((a, b) => a.id.localeCompare(b.id));
        let target = ordered;
        if (opts.startAfter) {
            const idx = ordered.findIndex((c) => c.id === opts.startAfter);
            target = idx >= 0 ? ordered.slice(idx + 1) : [];
        } else if (opts.collections.length) {
            target = ordered.filter((c) => opts.collections.includes(c.id))
                .sort((a, b) => opts.collections.indexOf(a.id) - opts.collections.indexOf(b.id));
        }

        if (target.length === 0) {
            console.log(opts.startAfter ? `[info] Nothing after "${opts.startAfter}".` : "[info] No collections matched.");
            process.exit(0);
        }

        console.log(`[${opts.dryRun ? "DRY-RUN" : "COPY"}] ${target.length} top-level collection(s): ${target.map((c) => c.id).join(", ")}`);

        let grand = 0;
        for (const c of target) {
            const n = await countDocs(srcDb.collection(c.id));
            grand += n;
            console.log(`  ${c.id}: ${n} top-level doc(s)`);
            if (!opts.dryRun) {
                await copyCollection(srcDb.collection(c.id), dstDb.collection(c.id), 0);
            }
        }
        console.log(`[${opts.dryRun ? "DRY-RUN" : "DONE"}] ${target.length} collection(s), ${grand} top-level document(s) ${opts.dryRun ? "would be copied." : "copied."}`);
        process.exit(0);
    } catch (e) {
        console.error("FATAL:", e.message || e);
        process.exit(1);
    }
})();
