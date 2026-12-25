# Daily Telegram Autopost — Cron Flow

Project: NgonoHub
Production: https://ngonohub.site
Last verified: 2026-12-25

> Operational doc. Counts and `POSTS_PER_DAY` change over time; update section 10 when the setup changes.

## 1. Overview

cron-job.org is the scheduler ("clock"). It does not post videos and does not know about MongoDB or Telegram. On its schedule it sends an HTTP request to the public endpoint. The Next.js route on Vercel is the worker: it authenticates the request, reads the daily quota from MongoDB, selects eligible videos, sends them to Telegram, and updates Mongo.

Flow:

```text
cron-job.org --GET + Authorization--> Vercel/Next route
route --> MongoDB (read stats/candidates)
route --> Telegram Bot API --> channel
route --> MongoDB (write postedAt/stats)
route --> JSON response --> cron-job.org history
```

## 2. Components

- **cron-job.org** — external scheduler/trigger only. It does not run application code.
- **`app/api/post-daily/route.ts`** — the endpoint: auth, dry/live mode, video selection, Telegram send, stats updates.
- **`lib/mongodb.ts`** — MongoDB connection.
- **MongoDB collections** — `videos` and `telegram_stats`.
- **Telegram Bot API** — sends a photo or text message to the configured channel.
- **Environment variables** — `CRON_SECRET`; `BOT_TOKEN` or `TELEGRAM_BOT_TOKEN`; `CHANNEL_ID` or `TELEGRAM_CHAT_ID`; `POSTS_PER_DAY` (default 4); `BASE_URL` or `NEXT_PUBLIC_BASE_URL` (default `https://ngonohub.site`).

## 3. Trigger and authentication

- cron-job.org sends a GET request to `https://ngonohub.site/api/post-daily` for live runs, or `https://ngonohub.site/api/post-daily?dryRun=true` for a dry run.
- Required header:

  ```text
  Authorization: Bearer <CRON_SECRET>
  ```

- The route compares the header with `CRON_SECRET`; missing or wrong returns `401` with `{"error":"Unauthorized"}`.
- The current route also accepts a raw token or an `x-cron-secret` header. Bearer is canonical. Some older deployments may require the exact `Bearer` form only.
- This is not a Clerk/user login. Clerk headers are irrelevant to this endpoint. Bot credentials stay server-side; the cron job only needs `CRON_SECRET`.
- cron-job.org is external and cannot reach `localhost:3000`. Use the public production URL.

## 4. Request lifecycle

1. **Authenticate** the `Authorization` header against `CRON_SECRET`.
2. **Read the mode**: `dryRun` or `dry` from the query string, or from a JSON/form body on POST. Values like `true`, `1`, `yes`, and `on` are treated as dry; false/0/no/off are live. Absent or false means live.
3. **Load environment**: bot token, channel ID, `POSTS_PER_DAY`, and base URL. Live mode requires the Telegram credentials; dry mode does not. Both require MongoDB access.
4. **Connect to MongoDB** and read the stats document for today's Africa/Nairobi date.
5. **Calculate the remaining quota**: `remaining = POSTS_PER_DAY - todayCount`.
6. **Dry run**: select up to `remaining` eligible videos, return how many would be posted, and stop. The current implementation does not send to Telegram or write to Mongo.
7. **Live run**: ensure/create the stats document, roll it over to the current Nairobi date if needed, select eligible videos, then process each one.
8. **Respond** with a JSON summary.

## 5. Dry run vs live

| Mode | Sends Telegram? | Writes to Mongo? | What `posted` means |
|------|-----------------|------------------|---------------------|
| Dry | No | No (current implementation) | Number that would be posted |
| Live | Yes, up to the remaining quota | Yes (`postedAt` and stats) | Number successfully posted |

Observed dry-run response (2026-12-25):

```json
{"dryRun":true,"posted":3,"failed":0,"remaining":0,"candidates":3,"todayCount":1,"postsPerDay":4,"errors":[]}
```

In dry mode, `posted` is hypothetical; it does not consume the daily quota. The dry run still needs MongoDB access.

Live responses include:

```text
dryRun, posted, failed, remaining, todayCount, postsPerDay, errors
```

The route returns `200` even when some videos fail to send. Unexpected server/DB errors return `500` with an `error` and `detail` in the current implementation.

## 6. Eligible videos and claims

A video is eligible when:

- `approved` is `true`
- `postedAt` is `null`
- it is among the oldest by `createdAt`
- it is within the remaining daily quota

Videos must be explicitly approved. The 100 videos that previously had missing/null `approved` values were set to `true`; new uploads still need approval unless that gate is changed.

Each live video is temporarily claimed with `telegramClaimedAt` before sending. This prevents duplicate posts from overlapping runs. The claim is cleared on success or failure. Claims older than one hour are treated as stale and can be retried.

Current state as of 2026-12-25, before any live run:

| Item | Value |
|------|-------|
| Approved videos | 102 |
| Already posted | 2 |
| Approved but not posted | 100 |
| Unapproved/null approved | 0 |
| `POSTS_PER_DAY` | 4 |

## 7. Daily cap and tracking

The daily counter lives in the `telegram_stats` collection, in one document with `_id: "telegram_stats"`:

| Field | Meaning |
|-------|---------|
| `date` | Africa/Nairobi date (`YYYY-MM-DD`) for the current counter |
| `todayCount` | Successful posts today (0 through `POSTS_PER_DAY`) |
| `totalPosted` | Cumulative successful posts; not reset daily |
| `lastRunAt` | Last insert/rollover/stat increment time |

On each live run:

1. The route gets today's date in `Africa/Nairobi` (UTC+3, no DST).
2. If the stats document's `date` is different, it rolls over: sets `date` to today, resets `todayCount` to 0, and keeps `totalPosted` cumulative.
3. It calculates `remaining = POSTS_PER_DAY - todayCount`.
4. It selects up to `remaining` eligible videos, oldest first.
5. For each successful Telegram send, it sets the video's `postedAt` and atomically increments the stats document only while the date is today and `todayCount < POSTS_PER_DAY`.
6. A failed send does not increment the stats; the claim is released and the video remains eligible for a later retry.

Example:

```text
Day 1 start:  date=2026-12-25, todayCount=0, totalPosted=0
Run:          posts 4 -> todayCount=4, totalPosted=4
Another run:  remaining=0 -> no posts
After Nairobi midnight:
Next run:     date=2026-12-26, todayCount=0, totalPosted=4
Run:          posts up to 4 again
```

If the cron does not run for a day, the next live run still sees the old date, rolls over, and gets the full daily allowance again (assuming eligible videos exist).

The normal design assumes one live run at a time. The per-video claim prevents duplicate videos, but two live runs running simultaneously can both read the same remaining quota and race the daily counter. Avoid overlapping scheduled and manual live runs.

`POSTS_PER_DAY` is read from the server environment on each request. Changing it in Vercel requires a redeploy for the new value to take effect.

## 8. Telegram message

Each video produces one message with this shape:

```text
[adult-content warning emoji] {video.title}

{baseUrl}/video/{video.videoId}/{slug}?utm_source=telegram&utm_medium=channel&utm_campaign={video.videoId}
```

The first token is a warning emoji, followed by the raw video title, a blank line, and the video URL. The URL includes UTM parameters for GA4 tracking: `utm_source=telegram`, `utm_medium=channel`, and a dynamic `utm_campaign` set to the video ID (unique per video). The URL uses the public `videoId` and a slug derived from the title: lowercased, spaces to hyphens, `.mp4` removed, underscores to spaces, and `hd` formatted as `(HD)`. The slug is not URL-encoded, so unusual titles can produce messy links.

Delivery variants:

- If `thumbnail` is set, the route calls `sendPhoto` with that image and the text as `caption`.
- Otherwise, if `muxPlaybackId` is set, it calls `sendPhoto` with the Mux thumbnail URL and the same caption.
- Otherwise, it calls `sendMessage` with the text and `disable_web_page_preview: true`.

There is no `parse_mode`, so the text is plain (Markdown/HTML is not interpreted). There are no buttons, hashtags, descriptions, ratings, or timestamps. The photo branch does not disable link previews; that flag is only on the text-message branch. The bot must be in the channel/admin with permission to post.

## 9. cron-job.org setup

1. Log in to cron-job.org and create a cron job.
2. **URL:** `https://ngonohub.site/api/post-daily?dryRun=true` for the first test. For live, use `https://ngonohub.site/api/post-daily` (no `dryRun`).
3. **Request method:** `GET`. The current route also supports POST with a JSON/form `dryRun` flag, but GET is simplest and matches the cron setup.
4. **Custom header:** add `Authorization` = `Bearer <CRON_SECRET>`. Use the Production value from Vercel's environment settings or `.env.production`; do not use the `.env.example` placeholder. Do not put the secret in the URL.
5. **Schedule:** once daily is enough because the route caps at 4/day. Example: `0 6 * * *`. Set the job/account timezone consistently; the route's daily boundary is Africa/Nairobi midnight regardless of the cron timezone. Additional runs same day still share the daily quota.
6. **Common settings:** enable Save responses so the JSON body is visible in history; optionally enable failure notifications.
7. **Test run:** run it once and expect `200` with the dry-run JSON. This does not post.
8. **Switch to live:** remove `?dryRun=true`, save, and run/test once. That posts up to the remaining quota for the current day. Then let the schedule handle subsequent runs.

Notes:

- If the deployment still returns `405` for POST, use GET; the old route was GET-only.
- A trailing slash returns `308`; some clients drop the Authorization header on redirects. Use the exact URL without a trailing slash.
- If you rotate `CRON_SECRET`, update Vercel, redeploy, and update the cron-job.org header.
- cron-job.org only sees HTTP status. The route returns 200 even when `failed > 0`, so check the saved response/history or have the route return 502 when `failed > 0` to get failure alerts.

## 10. Current configuration (2026-12-25, before live)

| Item | Value |
|------|-------|
| Approved videos | 102 |
| Already posted | 2 |
| Approved but not posted | 100 |
| Unapproved/null approved | 0 |
| `POSTS_PER_DAY` | 4 |
| Stats date | 2026-12-25 |
| `todayCount` | 1 |
| `totalPosted` | 1 |
| Last dry run | 3 candidates, `posted: 3`, `remaining: 0` |

The dry run does not change stats. A live run will increase `todayCount` and `totalPosted`. These values will change as videos are posted.

## 11. Verification and troubleshooting

Expected dry-run shape:

```json
{"dryRun":true,"posted":3,"failed":0,"remaining":0,"candidates":3,"todayCount":1,"postsPerDay":4,"errors":[]}
```

Expected live shape:

```json
{"dryRun":false,"posted":3,"failed":0,"remaining":0,"todayCount":4,"postsPerDay":4,"errors":[]}
```

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `401` | Missing/wrong `Authorization` header or secret; wrong/preview environment | Use `Authorization: Bearer <CRON_SECRET>`; verify the Production Vercel secret; redeploy after rotating; use the production URL |
| `405` | POST against an old GET-only deployment | Use GET (the current route also supports POST) |
| `308` | Trailing slash | Remove the trailing slash; some clients drop auth on redirects |
| `200` with `failed > 0` | Telegram send failed: bot not in channel/no permission, bad token, rate limit | Check `errors`; fix the bot/channel; retry later. Failed posts do not consume quota |
| `200` with `posted: 0` and "No approved, unposted videos available." | No eligible videos | Check `approved` and `postedAt`; approve new videos |
| `200` with "Daily post limit reached." | `todayCount` already at `POSTS_PER_DAY` | Wait for Nairobi midnight/next day, or raise `POSTS_PER_DAY` deliberately |
| `500` with `detail` | MongoDB/env error (live also needs bot/channel) | Check Vercel logs and env; dry needs Mongo, live needs Telegram credentials |
| `200` but no posts in Telegram | Used the dry URL; quota exhausted; no approvals; bot/channel issue | Check the URL query, response fields, stats, approvals, and channel membership |
| Cron did not run | Job disabled, schedule/timezone, or history | Enable the job, verify the schedule, and use a test run |

## 12. Security and operations

- Keep `CRON_SECRET` secret. Send it in the `Authorization` header, not the URL, and avoid logging it.
- The endpoint is publicly reachable but protected by this secret. If it leaks, rotate it: update Vercel, redeploy, and update the cron job. The old secret will return 401.
- Do not run multiple live instances at the same time; use one scheduled job and avoid overlapping manual tests.
- The Telegram bot token and channel ID belong in server-side environment variables, not in cron-job.org.
- Re-run a dry run after deploying or changing environment variables, then run one controlled live run before relying on the schedule.
