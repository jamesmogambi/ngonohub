# GA4 Registration Tracking

## Setup

- GA4 loads app-wide in `app/layout.tsx` via `next/script`, using `NEXT_PUBLIC_GA_ID` (measurement ID `G-XXXXXXX`).
- Registration tracking fires `gtag('event', 'sign_up', { method })` only after the server confirms a new account was created in MongoDB.

## Event

- Event name: `sign_up`
- Parameter: `method` — `"email"` or `"google"`.
- Fires once per new registration, including email verification and OAuth redirect flows.
- Never fires on button click, failed validation, errors, or normal logins.
- No PII (emails, names, usernames, phone numbers, user IDs, content titles) is sent.

## Files

- `app/layout.tsx` — GA4 script injection.
- `lib/analytics.ts` — `trackSignUp` helper.
- `server-actions/user.action.ts` — `createUser` returns `created: boolean`.
- `app/(auth)/SignUpForm.tsx` — fires on email registration completion.
- `app/(auth)/verify-email/VerifyEmailForm.tsx` — fires after email verification.
- `app/(auth)/callback/page.tsx` — fires on Google OAuth completion.

## Testing in GA4 Realtime

1. Set `NEXT_PUBLIC_GA_ID` in `.env.local`.
2. Run `npm run dev`.
3. Open GA4 Realtime view.
4. Register a new account (email and Google).
5. Confirm a single `sign_up` event appears per registration with the correct `method`.
6. Verify no PII in event parameters and UTM params remain on the landing URL.
