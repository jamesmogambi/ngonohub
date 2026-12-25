// app/api/post-daily/route.ts
// Daily Telegram autopost cron endpoint.
// Selects approved, not-yet-posted videos and posts them to a Telegram channel.
// Protected by CRON_SECRET. All tracking is stored in MongoDB (never in memory).
import { timingSafeEqual } from "crypto";
import { getDatabase } from "@/lib/mongodb";
import { VIDEO_COLLECTION, TELEGRAM_STATS_COLLECTION } from "@/lib/schemas";
import { formatVideoSlug } from "@/lib/utils";

const STATS_ID = "telegram_stats";
const CLAIM_STALE_MS = 60 * 60 * 1000; // 1 hour - reclaim crashed claims

function getNairobiDate(): string {
    return new Date().toLocaleDateString("en-CA", {
        timeZone: "Africa/Nairobi",
    }); // YYYY-MM-DD
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function safeEqual(a: string, b: string): boolean {
    const left = Buffer.from(a);
    const right = Buffer.from(b);
    return left.length === right.length && timingSafeEqual(left, right);
}

function isAuthorized(request: Request): boolean {
    const secret = process.env.CRON_SECRET;
    if (!secret) return false;

    const header = (request.headers.get("authorization") || "").trim();
    const bearer = /^Bearer\s+(.+)$/i.exec(header)?.[1]?.trim();
    const token = bearer || header || request.headers.get("x-cron-secret")?.trim() || "";

    return safeEqual(token, secret);
}

function parseBooleanFlag(value: unknown): boolean | undefined {
    if (typeof value === "boolean") return value;
    if (typeof value !== "string") return undefined;

    switch (value.trim().toLowerCase()) {
        case "true":
        case "1":
        case "yes":
        case "on":
            return true;
        case "false":
        case "0":
        case "no":
        case "off":
            return false;
        default:
            return undefined;
    }
}

async function ensureStats(db: any, todayDate: string, now: Date) {
    // Insert base doc if missing
    await db.collection(TELEGRAM_STATS_COLLECTION).updateOne(
        { _id: STATS_ID },
        {
            $setOnInsert: {
                _id: STATS_ID,
                date: todayDate,
                totalPosted: 0,
                todayCount: 0,
                lastRunAt: now,
            },
        },
        { upsert: true },
    );

    // Roll over to a new Nairobi day: reset todayCount, keep totalPosted
    await db.collection(TELEGRAM_STATS_COLLECTION).updateOne(
        { _id: STATS_ID, date: { $ne: todayDate } },
        {
            $set: { date: todayDate, todayCount: 0, lastRunAt: now },
        },
    );
}

async function readStats(db: any) {
    return db.collection(TELEGRAM_STATS_COLLECTION).findOne({ _id: STATS_ID });
}

async function incrementStats(db: any, todayDate: string, postsPerDay: number, now: Date) {
    const result = await db.collection(TELEGRAM_STATS_COLLECTION).findOneAndUpdate(
        {
            _id: STATS_ID,
            date: todayDate,
            todayCount: { $lt: postsPerDay },
        },
        {
            $inc: { totalPosted: 1, todayCount: 1 },
            $set: { lastRunAt: now },
        },
        { returnDocument: "after" },
    );
    return result != null;
}

async function sendTelegramMessage(
    botToken: string,
    channelId: string,
    text: string,
    photoUrl?: string,
): Promise<{ ok: boolean; retryAfter?: number; error?: string }> {
    const TIMEOUT_MS = 15000;

    const withTimeout = <T>(promise: Promise<T>, ms: number): Promise<T> => {
        let timer: ReturnType<typeof setTimeout> | null = null;
        const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error("request timed out")), ms);
        });
        return Promise.race([promise, timeoutPromise]).finally(() => {
            if (timer) clearTimeout(timer);
        });
    };

    try {
        const payload: any = {
            chat_id: channelId,
            caption: text,
        };

        if (photoUrl) {
            payload.photo = photoUrl;
            const res = await withTimeout(
                fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                }),
                TIMEOUT_MS,
            );
            const body = (await withTimeout(res.json(), TIMEOUT_MS)) as any;

            if (res.status === 429 && body?.parameters?.retry_after) {
                return { ok: false, retryAfter: Number(body.parameters.retry_after) };
            }
            if (!res.ok || !body.ok) {
                return { ok: false, error: body?.description || `HTTP ${res.status}` };
            }
            return { ok: true };
        }

        const res = await withTimeout(
            fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: channelId,
                    text,
                    disable_web_page_preview: true,
                }),
            }),
            TIMEOUT_MS,
        );

        const body = (await withTimeout(res.json(), TIMEOUT_MS)) as any;

        if (res.status === 429 && body?.parameters?.retry_after) {
            return { ok: false, retryAfter: Number(body.parameters.retry_after) };
        }
        if (!res.ok || !body.ok) {
            return { ok: false, error: body?.description || `HTTP ${res.status}` };
        }
        return { ok: true };
    } catch (err) {
        // Timeout or network error: unknown result, do not retry automatically
        return {
            ok: false,
            error: err instanceof Error ? err.message : "Request failed",
        };
    }
}

export async function GET(request: Request) {
    return handlePostDaily(request);
}

export async function POST(request: Request) {
    return handlePostDaily(request);
}

async function handlePostDaily(request: Request): Promise<Response> {
    if (!isAuthorized(request)) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        return await runPostDaily(request);
    } catch (error) {
        console.error("post-daily failed", error);
        return Response.json(
            {
                error: "Internal server error",
                detail: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 },
        );
    }
}

async function runPostDaily(request: Request): Promise<Response> {
    // --- Env ---
    const botToken = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
    const channelId = process.env.CHANNEL_ID || process.env.TELEGRAM_CHAT_ID;
    const postsPerDay = Number(process.env.POSTS_PER_DAY || 4);
    const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || "https://ngonohub.site";

    const url = new URL(request.url);
    let dryRun =
        parseBooleanFlag(url.searchParams.get("dryRun")) ??
        parseBooleanFlag(url.searchParams.get("dry")) ??
        false;

    if (request.method === "POST") {
        try {
            const raw = await request.text();
            const contentType = (request.headers.get("content-type") || "").toLowerCase();
            let body: any = null;

            if (raw) {
                if (contentType.includes("application/json")) {
                    body = JSON.parse(raw);
                } else if (contentType.includes("application/x-www-form-urlencoded")) {
                    body = Object.fromEntries(new URLSearchParams(raw));
                }
            }

            if (body && typeof body === "object") {
                dryRun = parseBooleanFlag(body.dryRun) ?? parseBooleanFlag(body.dry) ?? dryRun;
            }
        } catch {}
    }

    const now = new Date();
    const todayDate = getNairobiDate();

    const db = (await getDatabase()) as any;

    if (!dryRun) {
        await ensureStats(db, todayDate, now);
    }

    const stats = (await readStats(db)) || {
        totalPosted: 0,
        todayCount: 0,
        date: todayDate,
    };

    const todayCount: number = stats.date === todayDate ? stats.todayCount || 0 : 0;
    const remaining = Math.max(0, postsPerDay - todayCount);

    if (dryRun) {
        if (remaining === 0) {
            return Response.json({
                dryRun: true,
                posted: 0,
                failed: 0,
                remaining: 0,
                candidates: 0,
                todayCount,
                postsPerDay,
                message: "Daily post limit reached.",
            });
        }

        const candidates = await db
            .collection(VIDEO_COLLECTION)
            .find({ approved: true, postedAt: null })
            .sort({ createdAt: 1 })
            .limit(remaining)
            .toArray();

        const wouldPost = candidates.length;

        return Response.json({
            dryRun: true,
            posted: wouldPost,
            failed: 0,
            remaining: Math.max(0, postsPerDay - (todayCount + wouldPost)),
            candidates: wouldPost,
            todayCount,
            postsPerDay,
            errors: [],
            message: wouldPost === 0 ? "No approved, unposted videos available." : undefined,
        });
    }

    if (!botToken || !channelId) {
        return Response.json({ error: "BOT_TOKEN and CHANNEL_ID must be set" }, { status: 500 });
    }

    let posted = 0;
    let failed = 0;
    const errors: string[] = [];

    if (remaining > 0) {
        // Select candidates: approved, not yet posted. Oldest first.
        const candidates = await db
            .collection(VIDEO_COLLECTION)
            .find({ approved: true, postedAt: null })
            .sort({ createdAt: 1 })
            .limit(remaining)
            .toArray();

        const staleBefore = new Date(Date.now() - CLAIM_STALE_MS).toISOString();

        for (const video of candidates) {
            // --- Atomically claim the video (prevents duplicates on concurrent runs) ---
            const claimed = await db.collection(VIDEO_COLLECTION).findOneAndUpdate(
                {
                    _id: video._id,
                    approved: true,
                    postedAt: null,
                    $or: [
                        { telegramClaimedAt: null },
                        {
                            telegramClaimedAt: {
                                $lt: staleBefore,
                            },
                        },
                    ],
                },
                { $set: { telegramClaimedAt: now.toISOString() } },
                { returnDocument: "after" },
            );

            if (!claimed) {
                // Already claimed by another run or already posted
                continue;
            }

const slug = formatVideoSlug(video.title || "");
const link = `${baseUrl}/video/${video.videoId}/${slug}?utm_source=telegram&utm_medium=channel&utm_campaign=${encodeURIComponent(video.videoId)}`;
            const text = `🔞 ${video.title}\n\n${link}`;

            // Compute thumbnail for the Telegram post
            const photoUrl = video.thumbnail
                ? video.thumbnail
                : video.muxPlaybackId
                  ? `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?width=1200&height=630&fit_mode=smartcrop`
                  : undefined;

            // --- Send ---
            let result = await sendTelegramMessage(botToken, channelId, text, photoUrl);

            // Respect retry_after on 429: wait then retry once
            if (!result.ok && result.retryAfter) {
                await sleep(result.retryAfter * 1000);
                result = await sendTelegramMessage(botToken, channelId, text, photoUrl);
            }

            if (result.ok) {
                // --- Mark posted (claim becomes the post record) ---
                await db.collection(VIDEO_COLLECTION).updateOne(
                    { _id: video._id },
                    {
                        $set: { postedAt: now.toISOString() },
                        $unset: { telegramClaimedAt: "" },
                    },
                );
                // --- Atomically increment stats (enforces daily ceiling) ---
                await incrementStats(db, todayDate, postsPerDay, now);
                posted += 1;
            } else {
                // --- Release claim on error so it can be retried next run ---
                await db
                    .collection(VIDEO_COLLECTION)
                    .updateOne({ _id: video._id }, { $unset: { telegramClaimedAt: "" } });
                failed += 1;
                errors.push(`${video._id}: ${result.error || "Unknown error"}`);
            }
        }
    }

    // --- Final stats (for response) ---
    const finalStats = (await readStats(db)) || {
        totalPosted: 0,
        todayCount: 0,
    };
    const todayTotal = finalStats.date === todayDate ? finalStats.todayCount || 0 : 0;

    return Response.json({
        dryRun: false,
        posted,
        failed,
        remaining: Math.max(0, postsPerDay - todayTotal),
        todayCount: todayTotal,
        postsPerDay,
        errors: errors.slice(0, 20),
    });
}
