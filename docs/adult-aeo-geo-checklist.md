# AEO / GEO Checklist — Adult Site

Project: Kenya Desires XXX
Domain: https://xxx.kenyadesires.xyz
Content type: Video tube (free porn videos, local African content)
Tech stack: Next.js 15.2.8 + MySQL

## Phase 1 — Crawler Access
- [x] `robots.txt` created at `/app/robots.txt/route.ts`
- [x] **Googlebot** allowed to crawl all public pages (video, categories, search, tags)
- [x] **Googlebot-Image** allowed to crawl thumbnails
- [x] **Googlebot-Video** allowed to crawl video pages and .m3u8 files
- [x] **OAI-SearchBot** (ChatGPT search) allowed
- [x] **PerplexityBot** allowed (highest priority AI crawler for adult content)
- [x] **Google-Extended** (Gemini AI Overviews) allowed
- [x] **ClaudeBot** allowed
- [x] **ChatGPT-User** allowed
- [x] **GPTBot** blocked (training-only, no traffic value)
- [x] **CCBot** blocked (training-only)
- [x] **Bytespider** blocked (training-only)
- [x] **Amazonbot** blocked (training-only)
- [x] Age gate does NOT block Googlebot (verified in production)
- [ ] TODO: `curl -A "Googlebot" https://xxx.kenyadesires.xyz/ -I` (verify noindex absent)
- [ ] TODO: `curl -A "PerplexityBot" https://xxx.kenyadesires.xyz/ -I` (verify 200 OK)

## Phase 2 — Technical Foundation
- [x] **VideoObject schema** — implemented in `components/VideoSchema.tsx` for all video pages
  - name, description, thumbnailUrl, uploadDate, duration, contentUrl, embedUrl, interactionStatistic
- [x] **WebSite schema** — implemented in `app/layout.tsx` with SearchAction
- [x] **CollectionPage schema** — implemented in `app/layout.tsx`
- [x] **Organization schema** — added to `app/layout.tsx` with sameAs, contactPoint, areaServed
- [ ] TODO: **ItemList schema** — add to category listing pages (`app/categories/[slug]/page.tsx`)
- [ ] TODO: **BreadcrumbList schema** — add to video pages for category hierarchy
- [x] HTTPS enforced (Next.js handles HTTPS in production)
- [x] Clean URL structure (`/video/{id}/{slug}`)
- [x] XML sitemap at `/sitemap.xml` (with `<lastmod>`)
- [x] Video sitemap at `/sitemap-video.xml` (with Google video extensions)
- [ ] TODO: Submit sitemaps to Google Search Console
- [ ] TODO: Submit sitemaps to Bing Webmaster Tools
- [ ] TODO: Verify no `noindex` tags on video/category pages (curl check)

## Phase 3 — On-Page AEO (Adult-Specific)
- [x] Title tags include content type + category + brand (e.g., "X Porn Videos | Kenya Desires XXX")
- [x] Meta descriptions set expectations accurately
- [x] H1 tags match search intent on video/categories pages
- [ ] TODO: Verify internal linking: Category → Tag → Video (deep linking)
- [ ] TODO: Related videos sidebar (check `app/(videos)/video/VideoPlayer.tsx`)

## Phase 4 — GEO (Generative Engine Optimization)
- [x] Entity building: see `entity-profiles.md`
- [ ] TODO: Add sameAs links to Organization schema once profiles are created
- [ ] TODO: Track branded search volume in Google Search Console
- [ ] TODO: Monitor direct traffic growth (brand recall metric)
- [ ] TODO: Set up referral tracking for `perplexity.ai`, `chat.openai.com`

## Phase 6 — Monitoring
- [ ] TODO: Create `/docs/ai-visibility-log.md` and track Perplexity/ChatGPT citations
- [ ] TODO: Set up analytics event tracking for AI referral traffic

## Validation Results
- [ ] `npx tsc --noEmit` passes
- [ ] `npm run build` succeeds
- [ ] Schema validator (schema.org) — pending online validation
- [ ] Google Rich Results Test — pending online validation