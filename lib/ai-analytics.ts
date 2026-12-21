// lib/ai-analytics.ts
// Detection helpers for AI/answer-engine crawlers and chat referrals.
// Wire `logAiInteraction` into your analytics sink (or a middleware/route handler)
// where you have access to the request. Kept out of middleware.ts to avoid
// touching Clerk auth behaviour.

const AI_AGENTS = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Google-Extended",
    "Applebot-Extended",
    "Google-CloudVertex",
    "Gemini",
];

const CHAT_REFERERS = [
    "chatgpt.com",
    "openai.com",
    "perplexity.ai",
    "gemini.google.com",
    "copilot.microsoft.com",
    "msn.com",
];

export function isAiCrawler(userAgent?: string | null): boolean {
    if (!userAgent) return false;
    const ua = userAgent.toLowerCase();
    return AI_AGENTS.some((agent) => ua.includes(agent.toLowerCase()));
}

export function isChatReferral(referer?: string | null): boolean {
    if (!referer) return false;
    try {
        const host = new URL(referer).hostname;
        return CHAT_REFERERS.some((r) => host === r || host.endsWith(`.${r}`));
    } catch {
        return CHAT_REFERERS.some((r) => referer.includes(r));
    }
}

type AiInteraction = {
    path?: string;
    userAgent?: string | null;
    referer?: string | null;
    query?: string | null;
};

/**
 * Replace the console.warn with your analytics/analytics endpoint call.
 * Returns early for non-AI traffic so you don't pay for it.
 */
export function logAiInteraction({ path, userAgent, referer, query }: AiInteraction): void {
    const isAi = isAiCrawler(userAgent) || isChatReferral(referer);
    if (!isAi) return;

    const payload = {
        type: isAiCrawler(userAgent) ? "ai-crawler" : "chat-referral",
        path,
        referer,
        query,
        userAgent,
        timestamp: new Date().toISOString(),
    };

    // TODO: send to your analytics endpoint, e.g.
    // await fetch("/api/analytics/ai", { method: "POST", body: JSON.stringify(payload) });
    if (process.env.NODE_ENV !== "production") {
        console.warn("[ai-analytics]", payload);
    }
}