# NgonoHub Design System

## Overview

NgonoHub is a Next.js application using **shadcn/ui** (New York style) with **Tailwind CSS**. The design system is defined in `app/globals.css` via CSS variables and Tailwind theme tokens.

## Tech Stack

| Layer | Tool / Version |
|-------|----------------|
| Framework | Next.js (App Router, RSC enabled) |
| Styling | Tailwind CSS (`@tailwindcss/postcss`) |
| UI Components | shadcn/ui (style: `new-york`) |
| Icon Library | Lucide React |
| Utilities | `clsx` + `tailwind-merge` (`cn()` helper in `lib/utils.ts`) |
| Language | TypeScript |

## Color Palette

### Light mode (`:root`)

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#2a1c42` | Page background |
| `--foreground` | `#ffffff` | Primary text |
| `--primary` | `#e93458` | Brand / accent actions |
| `--primary-foreground` | `oklch(0.985 0 0)` | Text on primary |
| `--secondary` | `oklch(0.97 0 0)` | Secondary surfaces |
| `--secondary-foreground` | `oklch(0.205 0 0)` | Text on secondary |
| `--muted` | `oklch(0.97 0 0)` | Muted backgrounds |
| `--muted-foreground` | `oklch(0.556 0 0)` | Muted text |
| `--accent` | `oklch(0.97 0 0)` | Accent surfaces |
| `--accent-foreground` | `oklch(0.205 0 0)` | Text on accent |
| `--destructive` | `oklch(0.577 0.245 27.325)` | Delete / danger actions |
| `--border` | `oklch(0.922 0 0)` | Borders |
| `--input` | `oklch(0.922 0 0)` | Input backgrounds |
| `--ring` | `oklch(0.708 0 0)` | Focus rings |
| `--card` | `oklch(1 0 0)` | Card surfaces |
| `--card-foreground` | `oklch(0.145 0 0)` | Text on cards |
| `--radius` | `0.625rem` | Base border radius |

### Dark mode (`.dark`)

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `oklch(0.145 0 0)` | Page background |
| `--foreground` | `oklch(0.985 0 0)` | Primary text |
| `--primary` | `#e93458` | Brand / accent actions |
| `--primary-foreground` | `oklch(0.205 0 0)` | Text on primary |
| `--secondary` | `oklch(0.269 0 0)` | Secondary surfaces |
| `--secondary-foreground` | `oklch(0.985 0 0)` | Text on secondary |
| `--muted` | `oklch(0.269 0 0)` | Muted backgrounds |
| `--muted-foreground` | `oklch(0.708 0 0)` | Muted text |
| `--accent` | `oklch(0.269 0 0)` | Accent surfaces |
| `--accent-foreground` | `oklch(0.985 0 0)` | Text on accent |
| `--destructive` | `oklch(0.704 0.191 22.216)` | Delete / danger actions |
| `--border` | `oklch(1 0 0 / 10%)` | Borders |
| `--input` | `oklch(1 0 0 / 15%)` | Input backgrounds |
| `--ring` | `oklch(0.556 0 0)` | Focus rings |
| `--card` | `oklch(0.205 0 0)` | Card surfaces |
| `--card-foreground` | `oklch(0.985 0 0)` | Text on cards |

### Brand Colors

| Name | Hex / Oklch |
|------|-------------|
| Primary brand | `#e93458` (pink-red) |
| Purple dark | `#2a1c42` |
| Purple darker | `#1f1531` |

## Typography

- Base font size: `14px` (`text-[14px]` on `body`)
- Headings (`h1`, `h2`): `23px`
- Sans-serif font: Geist Sans (`--font-geist-sans`)
- Mono font: Geist Mono (`--font-geist-mono`)

## Border Radius

| Token | Value | Derivation |
|-------|-------|------------|
| `--radius-sm` | `calc(var(--radius) - 4px)` | |
| `--radius-md` | `calc(var(--radius) - 2px)` | |
| `--radius-lg` | `var(--radius)` | `0.625rem` |
| `--radius-xl` | `calc(var(--radius) + 4px)` | |

## Component Patterns

- All UI components live in `components/ui/` (shadcn/ui primitives).
- `cn()` utility merges Tailwind classes safely (`lib/utils.ts`).
- Custom variants defined in `globals.css`: `dark`, `hover`.
- Base layer applies `border-border` and `outline-ring/50` to all elements; `body` uses `bg-background text-foreground`.
- Logo branding uses `text-primary` with `border-[5px] border-primary` outlines and `font-black` weight.

## Branding Assets

New branding files live in `public/branding/` and are copied to `public/` root for conventional serving:

| Asset | Path |
|-------|------|
| Favicon (ICO) | `/favicon.ico` |
| Favicon 16x16 | `/favicon-16x16.png` |
| Favicon 32x32 | `/favicon-32x32.png` |
| Apple touch icon | `/apple-touch-icon.png` |
| Logo (PNG) | `/logo.png` |
| Logo (SVG) | `/logo.svg` |
| Logo on purple (PNG) | `/logo-on-purple.png` |
| Logo on purple (SVG) | `/logo-on-purple.svg` |
| Icon (SVG) | `/icon.svg` |

The `Logo` component (`components/Logo.tsx`) renders `/logo.svg`. The root layout (`app/layout.tsx`) references the favicon and apple-touch-icon at their standard root paths. The JSON-LD Organization schema points `logo` to `/logo.png`.

## File Locations

- Theme tokens: `app/globals.css`
- shadcn config: `components.json`
- Postcss config: `postcss.config.mjs`
- Utility helpers: `lib/utils.ts`
- UI components: `components/ui/`
- App layout: `app/layout.tsx`
- Logo component: `components/Logo.tsx`
