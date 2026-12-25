// app/api/post-daily/route.ts
// Daily Telegram autopost cron endpoint.
// Selects approved, not-yet-posted videos and posts them to a Telegram channel.
// Protected by CRON_SECRET. All tracking is stored in MongoDB (never in memory).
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
    const result = await db
        .collection(TELEGRAM_STATS_COLLECTION)
        .findOneAndUpdate(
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
    // --- Auth ---
    const authHeader = request.headers.get("authorization") || "";
    const expected = `Bearer ${process.env.CRON_SECRET}`;
    if (!process.env.CRON_SECRET || authHeader !== expected) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // --- Env ---
    const botToken = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
    const channelId = process.env.CHANNEL_ID || process.env.TELEGRAM_CHAT_ID;
    const postsPerDay = Number(process.env.POSTS_PER_DAY || 4);
    const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL ||
        process.env.BASE_URL ||
        "https://ngonohub.site";

    if (!botToken || !channelId) {
        return Response.json(
            { error: "BOT_TOKEN and CHANNEL_ID must be set" },
            { status: 500 },
        );
    }

    const url = new URL(request.url);
    const dryRun = url.searchParams.get("dryRun") === "true";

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

    const todayCount: number = stats.date === todayDate ? (stats.todayCount || 0) : 0;
    const remaining = Math.max(0, postsPerDay - todayCount);

    let posted = 0;
    let failed = 0;

    if (remaining > 0) {
        // Select candidates: approved, not yet posted. Oldest first.
        const candidates = await db
            .collection(VIDEO_COLLECTION)
            .find({ approved: true, postedAt: null })
            .sort({ createdAt: 1 })
            .limit(remaining)
            .toArray();

        for (const video of candidates) {
            // --- Atomically claim the video (prevents duplicates on concurrent runs) ---
            const claimed = await db
                .collection(VIDEO_COLLECTION)
                .findOneAndUpdate(
                    {
                        _id: video._id,
                        approved: true,
                        postedAt: null,
                        $or: [
                            { telegramClaimedAt: null },
                            {
                                telegramClaimedAt: {
                                    $lt: new Date(
                                        Date.now() - CLAIM_STALE_MS,
                                    ).toISOString(),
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

            if (dryRun) {
                // Simulate without sending or changing state
                await db
                    .collection(VIDEO_COLLECTION)
                    .updateOne({ _id: video._id }, { $unset: { telegramClaimedAt: "" } });
                posted += 1;
                continue;
            }

            const slug = formatVideoSlug(video.title || "");
            const link = `${baseUrl}/video/${video.videoId}/${slug}`;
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
                await db
                    .collection(VIDEO_COLLECTION)
                    .updateOne(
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
                    .updateOne(
                        { _id: video._id },
                        { $unset: { telegramClaimedAt: "" } },
                    );
                failed += 1;
            }
        }
    }

    // --- Final stats (for response) ---
    const finalStats = (await readStats(db)) || {
        totalPosted: 0,
        todayCount: 0,
    };

    return Response.json({
        posted,
        failed,
        todayCount: finalStats.date === todayDate ? (finalStats.todayCount || 0) : 0,
        totalPosted: finalStats.totalPosted || 0,
        remaining: Math.max(0, postsPerDay - (finalStats.date === todayDate ? (finalStats.todayCount || 0) : 0)),
        dryRun,
    });
}
