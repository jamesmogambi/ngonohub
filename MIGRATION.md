# Migration Scripts

## 1. Firestore → MySQL Migration

Migrates data from Firebase Firestore to local MySQL database.

```bash
# Dry run (preview what would be migrated)
npm run migrate:firestore -- --dry-run

# Actual migration
npm run migrate:firestore
```

Uses `.env.development` for Firebase Admin credentials.

## 2. Local MySQL → cPanel MySQL Migration

Three modes available:

### Export (Local → JSON files)
```bash
npm run migrate:local-cpanel export -- --dir=./migration-data
```
Exports all tables to JSON files in `./migration-data/` with a manifest.

### Import (JSON files → cPanel MySQL)
```bash
# Dry run first
npm run migrate:local-cpanel import -- --dir=./migration-data --dry-run

# Actual import
npm run migrate:local-cpanel import -- --dir=./migration-data
```

### Direct Sync (Local MySQL → cPanel MySQL)
```bash
# Dry run first
npm run migrate:local-cpanel sync -- --dry-run

# Actual sync
npm run migrate:local-cpanel sync
```

## Environment Variables Required

### For Firestore → MySQL (in `.env.development`):
```
ADMIN_PROJECT_ID=your-firebase-project-id
ADMIN_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=your_mysql_user
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=your_mysql_database
```

### For Local → cPanel (in `.env.local` or `.env.production`):
```
# Local MySQL (source)
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=your_local_mysql_user
MYSQL_PASSWORD=your_local_mysql_password
MYSQL_DATABASE=your_local_mysql_database

# cPanel MySQL (destination)
CPANEL_MYSQL_HOST=your-cpanel-host
CPANEL_MYSQL_PORT=3306
CPANEL_MYSQL_USER=your_cpanel_db_user
CPANEL_MYSQL_PASSWORD=your_cpanel_db_password
CPANEL_MYSQL_DATABASE=your_cpanel_db_name
```

## Typical Deployment Workflow

### Option A: Complete SQL Dump (Recommended - Single File Import)
```bash
# 1. Populate local MySQL from Firestore
npm run migrate:firestore

# 2. Generate complete dump (schema + data in one file)
npm run dump:complete -- --output=./kenyadesires-complete-dump.sql

# 3. Import on cPanel (via phpMyAdmin, MySQL CLI, or cPanel terminal)
# mysql -h CPANEL_HOST -u CPANEL_USER -p CPANEL_DB < kenyadesires-complete-dump.sql
```

### Option B: Step-by-Step Migration
1. **Initial setup**: Run `npm run migrate:firestore` to populate local MySQL from Firestore
2. **Create schema on cPanel**: Run `npm run migrate:cpanel` to create tables on cPanel MySQL
3. **Before deployment**: Run `npm run migrate:local-cpanel export` to create backup
4. **On cPanel**: Run `npm run migrate:local-cpanel import` to populate cPanel database
5. **For updates**: Run `npm run migrate:local-cpanel sync` to incrementally sync changes

## Tables Migrated

- `categories` - Video categories
- `users` - User profiles
- `support_tickets` - Support tickets
- `videos` - Video metadata
- `search_terms` - Popular search terms
- `comments` - Video comments
- `playlists` - User playlists