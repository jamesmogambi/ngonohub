// scripts/migrate-mysql-to-mongodb.mjs
// Migrates data from MySQL to MongoDB using the schemas in lib/schemas/.
// Run: node --env-file=.env.local scripts/migrate-mysql-to-mongodb.mjs
import mysql from "mysql2/promise";
import { MongoClient } from "mongodb";

const USER_COLLECTION = "users";
const VIDEO_COLLECTION = "videos";
const CATEGORY_COLLECTION = "categories";
const COMMENT_COLLECTION = "comments";
const PLAYLIST_COLLECTION = "playlists";
const SEARCH_TERM_COLLECTION = "search_terms";
const SUPPORT_TICKET_COLLECTION = "support_tickets";

const mysqlConn = await mysql.createConnection({
    host: process.env.MYSQL_HOST || "127.0.0.1",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
});

const mongo = new MongoClient(process.env.MONGODB_URI);
await mongo.connect();
const db = mongo.db(process.env.MONGODB_DB || "ngonohub");

const collections = [
    USER_COLLECTION,
    VIDEO_COLLECTION,
    CATEGORY_COLLECTION,
    COMMENT_COLLECTION,
    PLAYLIST_COLLECTION,
    SEARCH_TERM_COLLECTION,
    SUPPORT_TICKET_COLLECTION,
];

// Clear target collections for a clean migration
for (const name of collections) {
    await db.collection(name).deleteMany({});
    console.log(`Cleared ${name}`);
}

const parseJson = (val) => {
    if (val === null || val === undefined) return null;
    if (Array.isArray(val)) return val;
    if (typeof val === "object") return val;
    if (typeof val === "string") {
        const trimmed = val.trim();
        if (!trimmed) return null;
        try {
            return JSON.parse(trimmed);
        } catch {
            return val;
        }
    }
    return val;
};

const toArray = (val) => {
    const parsed = parseJson(val);
    if (Array.isArray(parsed)) return parsed;
    if (parsed === null || parsed === undefined) return [];
    return [parsed];
};

const toDateISO = (val) => {
    if (val === null || val === undefined) return null;
    if (val instanceof Date) return val.toISOString();
    return new Date(val).toISOString();
};

// --- users ---
const [usersRows] = await mysqlConn.query("SELECT * FROM users");
const usersDocs = usersRows.map((r) => ({
    _id: r.id,
    uid: r.uid,
    username: r.username,
    dateOfBirth: r.date_of_birth ? toDateISO(r.date_of_birth) : null,
    gender: r.gender,
    country: r.country,
    city: r.city,
    relationship: r.relationship,
    sexualOrientation: r.sexual_orientation,
    website: r.website,
    education: r.education,
    about: r.about,
    watchLater: toArray(r.watch_later),
    watchHistory: toArray(r.watch_history),
    favorites: toArray(r.favorites),
    createdAt: toDateISO(r.created_at),
    updatedAt: toDateISO(r.updated_at),
}));
if (usersDocs.length) await db.collection(USER_COLLECTION).insertMany(usersDocs);
console.log(`Migrated ${usersDocs.length} users`);

// --- videos ---
const [videosRows] = await mysqlConn.query("SELECT * FROM videos");
const videosDocs = videosRows.map((r) => ({
    _id: r.id,
    videoId: r.video_id,
    title: r.title,
    sourceUrl: r.source_url,
    thumbnail: r.thumbnail,
    views: r.views,
    likes: r.likes,
    dislikes: r.dislikes,
    duration: r.duration,
    videoQuality: r.video_quality,
    uploader: r.uploader,
    categories: toArray(r.categories),
    pornstars: toArray(r.pornstars),
    tags: toArray(r.tags),
    userLikes: toArray(r.user_likes),
    userDislikes: toArray(r.user_dislikes),
    comments: toArray(r.comments),
    createdAt: toDateISO(r.created_at),
    updatedAt: toDateISO(r.updated_at),
    muxAssetId: r.mux_asset_id,
    muxPlaybackId: r.mux_playback_id,
    muxDuration: r.mux_duration,
    muxStatus: r.mux_status,
    muxAspectRatio: r.mux_aspect_ratio,
    muxResolution: r.mux_resolution,
}));
if (videosDocs.length) await db.collection(VIDEO_COLLECTION).insertMany(videosDocs);
console.log(`Migrated ${videosDocs.length} videos`);

// --- categories ---
const [catsRows] = await mysqlConn.query("SELECT * FROM categories");
const catsDocs = catsRows.map((r) => ({
    _id: r.id,
    name: r.name,
    thumbnail: r.thumbnail,
    createdAt: toDateISO(r.created_at),
    updatedAt: toDateISO(r.updated_at),
}));
if (catsDocs.length) await db.collection(CATEGORY_COLLECTION).insertMany(catsDocs);
console.log(`Migrated ${catsDocs.length} categories`);

// --- comments ---
const [commentsRows] = await mysqlConn.query("SELECT * FROM comments");
const commentsDocs = commentsRows.map((r) => ({
    _id: r.id,
    userId: r.user_id,
    videoId: r.video_id,
    text: r.text,
    likes: toArray(r.likes),
    dislikes: toArray(r.dislikes),
    createdAt: toDateISO(r.created_at),
    updatedAt: toDateISO(r.updated_at),
}));
if (commentsDocs.length) await db.collection(COMMENT_COLLECTION).insertMany(commentsDocs);
console.log(`Migrated ${commentsDocs.length} comments`);

// --- playlists ---
const [playlistsRows] = await mysqlConn.query("SELECT * FROM playlists");
const playlistsDocs = playlistsRows.map((r) => ({
    _id: r.id,
    title: r.title,
    description: r.description,
    userId: r.user_id,
    videos: toArray(r.videos),
    createdAt: toDateISO(r.created_at),
    updatedAt: toDateISO(r.updated_at),
}));
if (playlistsDocs.length) await db.collection(PLAYLIST_COLLECTION).insertMany(playlistsDocs);
console.log(`Migrated ${playlistsDocs.length} playlists`);

// --- search_terms ---
const [searchRows] = await mysqlConn.query("SELECT * FROM search_terms");
const searchDocs = searchRows.map((r) => ({
    _id: r.id,
    term: r.term,
    normalizedTerm: r.normalized_term,
    count: r.count,
    lastSearchedAt: r.last_searched_at ? toDateISO(r.last_searched_at) : null,
    createdAt: null,
    updatedAt: null,
}));
if (searchDocs.length) await db.collection(SEARCH_TERM_COLLECTION).insertMany(searchDocs);
console.log(`Migrated ${searchDocs.length} search_terms`);

// --- support_tickets ---
const [ticketsRows] = await mysqlConn.query("SELECT * FROM support_tickets");
const ticketsDocs = ticketsRows.map((r) => ({
    _id: r.id,
    subject: r.subject,
    email: r.email,
    message: r.message,
    fileUrl: r.file_url,
    fileName: r.file_name,
    status: r.status,
    createdAt: toDateISO(r.created_at),
    updatedAt: null,
}));
if (ticketsDocs.length) await db.collection(SUPPORT_TICKET_COLLECTION).insertMany(ticketsDocs);
console.log(`Migrated ${ticketsDocs.length} support_tickets`);

await mysqlConn.end();
await mongo.close();
console.log("Migration complete");
