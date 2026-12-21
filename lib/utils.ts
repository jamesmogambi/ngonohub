import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function convertToHyphenated(str: string) {
    return str.toLowerCase().replace(/\s+/g, "-");
}

export function formatSlugToTitle(slug: string) {
    if (!slug) return "";
    return slug
        .split(/[\s-]+/) // Split by spaces or hyphens
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize first letter of each word
        .join(" "); // Join with space
}

// Example usage:
// formatSlugToTitle('big-ass-porn') => "Big Ass Porn"
// formatSlugToTitle('african porn videos') => "African Porn Videos"

export function formatVideoSlug(title: string): string {
    return formatMetaDataTitle(convertToHyphenated(title || ""));
}

// Example usage:
// formatVideoSlug("My Video _HD.mp4") -> "my-video-(hd)"

export function getFirstLetterUppercase(text: string): string {
    if (!text) return "";
    return text.charAt(0).toUpperCase();
}

export function capitalizeFirstLetter(text: string): string {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// console.log(capitalizeFirstLetter("hello WORLD")); // "Hello world"
// console.log(capitalizeFirstLetter("JAVASCRIPT")); // "Javascript"
// console.log(capitalizeFirstLetter("tEsT cAsE")); // "Test case"
// console.log(capitalizeFirstLetter("")); /

export function timeAgo(dateString: string): string {
    const now = new Date();
    const pastDate = new Date(dateString);
    const diffInMilliseconds = now.getTime() - pastDate.getTime();

    // Calculate time units
    const seconds = Math.floor(diffInMilliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    // Determine the appropriate unit
    if (years > 0) {
        return `${years} year${years > 1 ? "s" : ""} ago`;
    } else if (months > 0) {
        return `${months} month${months > 1 ? "s" : ""} ago`;
    } else if (weeks > 0) {
        return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    } else if (days > 0) {
        return `${days} day${days > 1 ? "s" : ""} ago`;
    } else if (hours > 0) {
        return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    } else if (minutes > 0) {
        return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    } else {
        return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
    }
}

/**
 * Converts a large number (e.g., scientific notation) into a readable format with whole numbers.
 * @param num - The number to be converted.
 * @returns A string representing the readable number.
 */
export function formatLargeNumber(num: number): string {
    if (!isFinite(num)) return "Infinity";

    const units = ["", "K", "M", "B", "T", "P", "E"];
    const tier = Math.floor(Math.log10(Math.abs(num)) / 3);

    if (tier === 0) return Math.floor(num).toString();

    const unit = units[tier] || ""; // Ensure unit is defined
    const scaled = Math.floor(num / Math.pow(10, tier * 3)); // Use Math.floor to ensure whole numbers

    return `${scaled}${unit}`;
}

// Example usage:
// formatLargeNumber(9577839992889693) => "9P"
// formatLargeNumber(1500) => "1K"
// formatLargeNumber(999) => "999"

/**
 * Calculates the percentage of likes from total reactions.
 * @param likes - Number of likes (non-negative integer).
 * @param dislikes - Number of dislikes (non-negative integer).
 * @returns Like percentage (0–100), rounded to one decimal place.
 */
export function getLikePercentage(likes: number, dislikes: number): number {
    const total = likes + dislikes;
    if (total === 0) return 0;
    return Math.round((likes / total) * 100);
}

// export function getLikePercentage(likes: number, dislikes: number): number {
//   const total = likes + dislikes;
//   if (total === 0) return 0;
//   return parseFloat(((likes / total) * 100).toFixed(1));
// }

/**
 * Formats a raw view count into a human-readable string.
 * @param views - Number of views (non-negative integer).
 * @returns Formatted string like "1.2K views", "3.4M views", etc.
 */
export function formatViewCount(views: number): string {
    if (views < 0) throw new Error("View count must be non-negative");

    if (views < 1_000) return `${views} `;
    if (views < 1_000_000) return `${(views / 1_000).toFixed(1)}K `;
    if (views < 1_000_000_000) return `${(views / 1_000_000).toFixed(1)}M `;

    return `${(views / 1_000_000_000).toFixed(1)}B `;
}

export function safeDateISO(date: any): string | null {
    if (!date) return null;
    const d = new Date(date);
    if (isNaN(d.getTime())) return null;
    return d.toISOString();
}

export const scrollToTop = () => {
    if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
};

/**
 * Cleans up a raw filename by removing .mp4 and formatting it for readability.
 * Example: "Je_l_ai_remplie_sur_le_canape._hd.mp4" → "Je l'ai remplie sur le canapé (HD)"
 */
export function formatMetaDataTitle(rawTitle: string) {
    return rawTitle
        .replace(/\.mp4$/i, "") // Remove .mp4 extension
        .replace(/_/g, " ") // Replace underscores with spaces
        .replace(/\bhd\b/i, "(HD)") // Format "hd" as "(HD)"
        .replace(/\s+\(HD\)$/, " (HD)") // Ensure spacing before (HD)
        .trim();
}

// Example usage
const raw = "Je_l_ai_remplie_sur_le_canape._hd.mp4";
const formatted = formatMetaDataTitle(raw);
console.log(formatted); // "Je l'ai remplie sur le canapé (HD)"
