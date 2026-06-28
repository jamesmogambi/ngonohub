// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = 'https://xxx.kenyadesires.com';
    
    return {
        rules: [
            // ============================================
            // MAIN CRAWLER WITH ADULT CONTENT SIGNALS
            // ============================================
            {
                userAgent: '*',
                allow: [
                    '/',
                    '/*.html',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/search/*',
                    '/tags/*',
                    '/playlists/*',
                    '/members/*',
                ],
                disallow: [
                    // System & API
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/images/',
                    
                    // Authentication
                    '/auth/',
                    '/signup',
                    '/login',
                    '/reset-password',
                    '/restore-password',
                    '/verify-email',
                    '/password-code-verification',
                    
                    // Private user content
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                    '/playlists/create/',
                    '/playlists/edit/',
                    '/members/*/edit',
                    '/members/*/settings',
                    '/profile/',
                    '/settings/',
                    
                    // Admin
                    '/admin/',
                    '/dashboard/',
                    '/moderation/',
                    '/reports/',
                    
                    // Advertising
                    '/advertising/',
                ],
                // Adult content specific crawl delay
                crawlDelay: 3,
            },
            
            // ============================================
            // GOOGLEBOT WITH ADULT CONTENT OPTIMIZATION
            // ============================================
            {
                userAgent: 'Googlebot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/search/*',
                    '/tags/*',
                    '/playlists/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/signup',
                    '/login',
                    '/reset-password',
                    '/restore-password',
                    '/verify-email',
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                    '/playlists/create/',
                    '/playlists/edit/',
                    '/members/*/edit',
                    '/admin/',
                    '/dashboard/',
                    '/advertising/',
                ],
                // Faster crawl for Google
                crawlDelay: 1.5,
            },
            
            // ============================================
            // GOOGLEBOT IMAGE - CRITICAL FOR THUMBNAILS
            // ============================================
            {
                userAgent: 'Googlebot-Image',
                allow: [
                    '/*.jpg',
                    '/*.jpeg',
                    '/*.png',
                    '/*.webp',
                    '/*.gif',
                    '/*.avif',
                    '/_next/image*',
                ],
                disallow: [
                    '/static/',
                    '/images/',
                    '/api/',
                ],
                // Slower crawl for images to reduce server load
                crawlDelay: 5,
            },
            
            // ============================================
            // GOOGLEBOT VIDEO - FOR VIDEO SEARCH
            // ============================================
            {
                userAgent: 'Googlebot-Video',
                allow: [
                    '/video/*',
                    '/videos/*',
                    '/playlists/*',
                    '/*.mp4',
                    '/*.webm',
                    '/*.m3u8',
                ],
                disallow: [
                    '/_next/',
                    '/api/',
                    '/auth/',
                    '/admin/',
                ],
                crawlDelay: 3,
            },
            
            // ============================================
            // BINGBOT
            // ============================================
            {
                userAgent: 'Bingbot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/search/*',
                    '/tags/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/signup',
                    '/login',
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                    '/admin/',
                    '/dashboard/',
                    '/advertising/',
                ],
                crawlDelay: 2,
            },
            
            // ============================================
            // YANDEX - POPULAR IN EASTERN EUROPE
            // ============================================
            {
                userAgent: 'YandexBot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/search/*',
                    '/tags/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/signup',
                    '/login',
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 2,
            },
            
            // ============================================
            // DUCKDUCKGO
            // ============================================
            {
                userAgent: 'DuckDuckBot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/signup',
                    '/login',
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 3,
            },
            
            // ============================================
            // BAIDU - CHINESE SEARCH ENGINE
            // ============================================
            {
                userAgent: 'Baiduspider',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/signup',
                    '/login',
                    '/history/',
                    '/favorites/',
                    '/admin/',
                ],
                crawlDelay: 5,
            },
            
            // ============================================
            // ADULT CONTENT DIRECTORY CRAWLERS
            // ============================================
            {
                userAgent: 'Adult-Content-Crawler',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/tags/*',
                    '/search/*',
                    '/playlists/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/admin/',
                    '/dashboard/',
                    '/profile/',
                    '/settings/',
                    '/history/',
                    '/favorites/',
                    '/watch-later/',
                ],
                crawlDelay: 2,
            },
            
            // ============================================
            // SOCIAL MEDIA BOTS (FOR SHARING PREVIEWS)
            // ============================================
            {
                userAgent: 'Twitterbot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/tags/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/auth/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 1,
            },
            {
                userAgent: 'facebookexternalhit',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/auth/',
                    '/admin/',
                ],
                crawlDelay: 1,
            },
            {
                userAgent: 'LinkedInBot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/auth/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 1,
            },
            
            // ============================================
            // SEO & MONITORING BOTS
            // ============================================
            {
                userAgent: 'SemrushBot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/tags/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 2,
            },
            {
                userAgent: 'AhrefsBot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                    '/tags/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/admin/',
                    '/dashboard/',
                ],
                crawlDelay: 2,
            },
            {
                userAgent: 'MJ12bot',
                allow: [
                    '/',
                    '/video/*',
                    '/videos/*',
                    '/categories/*',
                ],
                disallow: [
                    '/api/',
                    '/_next/',
                    '/static/',
                    '/auth/',
                    '/admin/',
                ],
                crawlDelay: 3,
            },
            
            // ============================================
            // BLOCK AI TRAINING BOTS (OPTIONAL)
            // ============================================
            {
                userAgent: 'GPTBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'ChatGPT-User',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'Google-Extended',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'CCBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'PetalBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'Amazonbot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'ClaudeBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'Claude-Web',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'PerplexityBot',
                disallow: [
                    '/',
                ],
            },
            
            // ============================================
            // BLOCK KNOWN BAD BOTS & SCRAPERS
            // ============================================
            {
                userAgent: 'MegaIndex.ru',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'BLEXBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'DataForSeoBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'DotBot',
                disallow: [
                    '/',
                ],
            },
            {
                userAgent: 'ZoominfoBot',
                disallow: [
                    '/',
                ],
            },
        ],
        sitemap: [
            `${baseUrl}/sitemap.xml`,
            `${baseUrl}/sitemap-video.xml`,
        ],
        host: baseUrl,
    };
}