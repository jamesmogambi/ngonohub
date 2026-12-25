# GA4 Visitor Tracking

## Setup

- GA4 loads app-wide in `app/layout.tsx` via `next/script` using `NEXT_PUBLIC_GA_ID`.
- Standard page views are sent automatically on every route change through `gtag('config', NEXT_PUBLIC_GA_ID)` (page view tracking enabled).
- Google Tag Manager (`GTM-MBVV2L3G`) is also loaded in the layout for additional tag management.

## What is tracked

- Page views, sessions, user counts, and engagement metrics for all visitors.
- Acquisition sources via UTM parameters preserved on landing URLs (`utm_source`, `utm_medium`, `utm_campaign`).
- No PII is collected; only standard GA4 metrics and UTM attribution.

## Testing in GA4 Realtime

1. Set `NEXT_PUBLIC_GA_ID` in `.env.local`.
2. Run `npm run dev`.
3. Open GA4 Realtime view.
4. Browse the app in a new tab.
5. Confirm page views and active users appear in Realtime.
6. Verify UTM parameters on the landing URL are reflected in acquisition reports.
