-- ============================================================================
-- Neon SQL Migration: Firestore Collections → PostgreSQL Tables
-- Generated: 2026-09-17
-- ============================================================================
-- Each Firestore collection is mapped to a PostgreSQL table.
-- Firestore document IDs are preserved as the primary key (TEXT).
-- Firestore arrays are mapped to native PostgreSQL TEXT[] columns.
-- Firestore server timestamps are mapped to TIMESTAMPTZ with DEFAULT NOW().
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. categories (from Firestore collection "categories")
-- Type: CategoryFirestoreData
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
    id              TEXT PRIMARY KEY,           -- Firestore document ID
    name            TEXT NOT NULL,
    thumbnail       TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. users (from Firestore collection "users")
-- Type: UserFirestoreData
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id                  TEXT PRIMARY KEY,   -- Firestore document ID
    uid                 TEXT NOT NULL,
    username            TEXT NOT NULL,
    date_of_birth       DATE,
    gender              TEXT,
    country             TEXT,
    city                TEXT,
    relationship        TEXT,
    sexual_orientation  TEXT,
    website             TEXT,
    education           TEXT,
    about               TEXT,
    watch_later         TEXT[] DEFAULT '{}',
    watch_history       TEXT[] DEFAULT '{}',
    favorites           TEXT[] DEFAULT '{}',
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. support_tickets (from Firestore collection "support_tickets")
-- Type: SupportTicket
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS support_tickets (
    id          TEXT PRIMARY KEY,   -- Firestore document ID
    subject     TEXT NOT NULL CHECK (subject IN (
                    'DMCA / Copyright Infringement',
                    'Technical problems',
                    'Inappropriate content',
                    'Support request'
                )),
    email       TEXT NOT NULL,
    message     TEXT NOT NULL,
    file_url    TEXT,
    file_name   TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    status      TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'pending', 'resolved'))
);

-- ----------------------------------------------------------------------------
-- 4. videos (from Firestore collection "videos")
-- Type: Video
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS videos (
    id              TEXT PRIMARY KEY,   -- Firestore document ID
    video_id        TEXT NOT NULL,
    title           TEXT NOT NULL,
    source_url      TEXT NOT NULL,
    thumbnail       TEXT,
    views           BIGINT NOT NULL DEFAULT 0,
    likes           BIGINT NOT NULL DEFAULT 0,
    dislikes        BIGINT NOT NULL DEFAULT 0,
    duration        TEXT,
    video_quality   TEXT,
    uploader        TEXT,
    categories      TEXT[] DEFAULT '{}',
    pornstars       TEXT[] DEFAULT '{}',
    tags            TEXT[] DEFAULT '{}',
    user_likes      TEXT[] DEFAULT '{}',
    user_dislikes   TEXT[] DEFAULT '{}',
    comments        JSONB DEFAULT '[]',
    created_at      TIMESTAMPTZ,
    updated_at      TIMESTAMPTZ,
    mux_asset_id    TEXT,
    mux_playback_id TEXT,
    mux_duration    DOUBLE PRECISION,
    mux_status      TEXT CHECK (mux_status IN ('preparing', 'ready', 'errored')),
    mux_aspect_ratio TEXT,
    mux_resolution  TEXT
);

-- ----------------------------------------------------------------------------
-- 5. search_terms (from Firestore collection "search_terms")
-- Type: SearchTerm
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS search_terms (
    id              TEXT PRIMARY KEY,   -- Firestore document ID (normalized term)
    term            TEXT NOT NULL,
    normalized_term TEXT NOT NULL,
    count           BIGINT NOT NULL DEFAULT 0,
    last_searched_at TIMESTAMPTZ
);

-- ----------------------------------------------------------------------------
-- 6. comments (from Firestore collection "comments")
-- Type: IComment
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS comments (
    id          TEXT PRIMARY KEY,   -- Firestore document ID
    user_id     TEXT NOT NULL,
    video_id    TEXT NOT NULL,
    text        TEXT NOT NULL,
    likes       TEXT[] DEFAULT '{}',   -- array of user IDs
    dislikes    TEXT[] DEFAULT '{}',   -- array of user IDs
    created_at  TIMESTAMPTZ,
    updated_at  TIMESTAMPTZ
);

-- ----------------------------------------------------------------------------
-- 7. playlists (from Firestore collection "playlists")
-- Type: Playlist
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS playlists (
    id          TEXT PRIMARY KEY,   -- Firestore document ID
    title       TEXT NOT NULL,
    description TEXT DEFAULT '',
    user_id     TEXT NOT NULL,
    videos      TEXT[] DEFAULT '{}',   -- array of video IDs
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Indexes for common query patterns
-- ============================================================================

-- Users: lookup by uid (auth) and username (search)
CREATE INDEX IF NOT EXISTS idx_users_uid ON users (uid);
CREATE INDEX IF NOT EXISTS idx_users_username ON users (username);

-- Videos: lookup by video_id, uploader, and category filtering
CREATE INDEX IF NOT EXISTS idx_videos_video_id ON videos (video_id);
CREATE INDEX IF NOT EXISTS idx_videos_uploader ON videos (uploader);
CREATE INDEX IF NOT EXISTS idx_videos_views ON videos (views DESC);
CREATE INDEX IF NOT EXISTS idx_videos_likes ON videos (likes DESC);
CREATE INDEX IF NOT EXISTS idx_videos_categories ON videos USING GIN (categories);

-- Comments: lookup by video_id and user_id
CREATE INDEX IF NOT EXISTS idx_comments_video_id ON comments (video_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments (user_id);

-- Playlists: lookup by user_id
CREATE INDEX IF NOT EXISTS idx_playlists_user_id ON playlists (user_id);

-- Search terms: ordering by count
CREATE INDEX IF NOT EXISTS idx_search_terms_count ON search_terms (count DESC);

-- Support tickets: lookup by status
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON support_tickets (status);