-- ============================================================================
-- MySQL 8.0 Schema: Firestore Collections → MySQL Tables
-- Converted from PostgreSQL (Neon) schema in scripts/firestore-to-neon.sql
--
-- Key differences from PostgreSQL:
--   TEXT[]  →  JSON       (arrays stored as JSON arrays)
--   JSONB   →  JSON
--   TIMESTAMPTZS → TIMESTAMP
--   DOUBLE PRECISION → DOUBLE
--   ANY(arr) → JSON_CONTAINS
--   array_append/remove → JSON_ARRAY_APPEND / JSON_REMOVE
--   ON CONFLICT → ON DUPLICATE KEY UPDATE
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. categories (from Firestore collection "categories")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    id          VARCHAR(255) PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    thumbnail   TEXT,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 2. users (from Firestore collection "users")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id                  VARCHAR(255) PRIMARY KEY,
    uid                 VARCHAR(255) NOT NULL,
    username            VARCHAR(255) NOT NULL,
    date_of_birth       DATE,
    gender              TEXT,
    country             TEXT,
    city                TEXT,
    relationship        TEXT,
    sexual_orientation  TEXT,
    website             TEXT,
    education           TEXT,
    about               TEXT,
    watch_later         JSON DEFAULT '[]',
    watch_history       JSON DEFAULT '[]',
    favorites           JSON DEFAULT '[]',
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 3. support_tickets (from Firestore collection "support_tickets")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS support_tickets (
    id          VARCHAR(255) PRIMARY KEY,
    subject     VARCHAR(255) NOT NULL,
    email       TEXT NOT NULL,
    message     TEXT NOT NULL,
    file_url    TEXT,
    file_name   TEXT,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status      VARCHAR(50) NOT NULL DEFAULT 'new'
);

-- ----------------------------------------------------------------------------
-- 4. videos (from Firestore collection "videos")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS videos (
    id              VARCHAR(255) PRIMARY KEY,
    video_id        VARCHAR(255) NOT NULL,
    title           TEXT NOT NULL,
    source_url      TEXT NOT NULL,
    thumbnail       TEXT,
    views           BIGINT NOT NULL DEFAULT 0,
    likes           BIGINT NOT NULL DEFAULT 0,
    dislikes        BIGINT NOT NULL DEFAULT 0,
    duration        TEXT,
    video_quality   TEXT,
    uploader        TEXT,
    categories      JSON DEFAULT '[]',
    pornstars       JSON DEFAULT '[]',
    tags            JSON DEFAULT '[]',
    user_likes      JSON DEFAULT '[]',
    user_dislikes   JSON DEFAULT '[]',
    comments        JSON DEFAULT '[]',
    created_at      TIMESTAMP,
    updated_at      TIMESTAMP,
    mux_asset_id    TEXT,
    mux_playback_id TEXT,
    mux_duration    DOUBLE,
    mux_status      VARCHAR(50),
    mux_aspect_ratio TEXT,
    mux_resolution  TEXT
);

-- ----------------------------------------------------------------------------
-- 5. search_terms (from Firestore collection "search_terms")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS search_terms (
    id               VARCHAR(255) PRIMARY KEY,
    term             TEXT NOT NULL,
    normalized_term  TEXT NOT NULL,
    count            BIGINT NOT NULL DEFAULT 0,
    last_searched_at TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 6. comments (from Firestore collection "comments")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS comments (
    id          VARCHAR(255) PRIMARY KEY,
    user_id     VARCHAR(255) NOT NULL,
    video_id    VARCHAR(255) NOT NULL,
    text        TEXT NOT NULL,
    likes       JSON DEFAULT '[]',
    dislikes    JSON DEFAULT '[]',
    created_at  TIMESTAMP,
    updated_at  TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 7. playlists (from Firestore collection "playlists")
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS playlists (
    id          VARCHAR(255) PRIMARY KEY,
    title       TEXT NOT NULL,
    description TEXT DEFAULT '',
    user_id     VARCHAR(255) NOT NULL,
    videos      JSON DEFAULT '[]',
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================================
-- Indexes for common query patterns
-- ============================================================================

-- Users: lookup by uid (auth) and username (search)
CREATE INDEX idx_users_uid ON users (uid);
CREATE INDEX idx_users_username ON users (username);

-- Videos: lookup by video_id, uploader, sorting
CREATE INDEX idx_videos_video_id ON videos (video_id);
CREATE INDEX idx_videos_uploader ON videos (uploader);
CREATE INDEX idx_videos_views ON videos (views DESC);
CREATE INDEX idx_videos_likes ON videos (likes DESC);

-- Videos: JSON array member lookups (JSON_CONTAINS)
-- MySQL 8.0+ supports functional indexes on JSON expressions.
-- These are optional — queries work without them, just slower.
-- Uncomment if needed for large datasets:
-- ALTER TABLE videos ADD COLUMN categories_idx VARCHAR(255) GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(categories, '$[0]'))) VIRTUAL;
-- CREATE INDEX idx_videos_categories_gen ON videos (categories_idx);
-- ALTER TABLE videos ADD COLUMN pornstars_idx VARCHAR(255) GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(pornstars, '$[0]'))) VIRTUAL;
-- CREATE INDEX idx_videos_pornstars_gen ON videos (pornstars_idx);

-- Comments: lookup by video_id and user_id
CREATE INDEX idx_comments_video_id ON comments (video_id);
CREATE INDEX idx_comments_user_id ON comments (user_id);

-- Playlists: lookup by user_id
CREATE INDEX idx_playlists_user_id ON playlists (user_id);

-- Search terms: ordering by count
CREATE INDEX idx_search_terms_count ON search_terms (count DESC);

-- Support tickets: lookup by status (MySQL doesn't support CHECK constraints
-- in older versions, so the ENUM is a good alternative for MySQL 5.7)
-- In MySQL 8.0+, use: status ENUM('new','pending','resolved') NOT NULL DEFAULT 'new'
-- See ALTER TABLE below.
CREATE INDEX idx_support_tickets_status ON support_tickets (status);
