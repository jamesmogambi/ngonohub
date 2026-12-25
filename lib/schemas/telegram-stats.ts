import { z } from "zod";

export const TELEGRAM_STATS_COLLECTION = "telegram_stats";

export const TelegramStatsSchema = z.object({
    _id: z.string().default("telegram_stats"),
    date: z.string(), // Africa/Nairobi date YYYY-MM-DD
    totalPosted: z.number().int().nonnegative().default(0),
    todayCount: z.number().int().nonnegative().default(0),
    lastRunAt: z.string().datetime().optional().nullable(),
});

export type TelegramStats = z.infer<typeof TelegramStatsSchema>;
