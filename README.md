# Mcdavidson Technologies

Production website for Mcdavidson Technologies Limited, built with React, Vite, Hono, tRPC, PostgreSQL, Drizzle ORM, and Supabase authentication/storage.

## Features

- Public pages for company information, services, projects, properties, gallery, blog, FAQs, careers, testimonials, and contact enquiries
- Admin dashboard with protected CRUD workflows for properties, content, media, leads, users, and gallery albums
- Supabase authentication with database-backed user roles and Supabase media storage
- tRPC API hosted by Hono through Netlify Functions

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v3 + shadcn/ui
- GSAP + ScrollTrigger for parallax and fade-ins
- three.js for the bottom-section shader
- tRPC 11 + Hono + Drizzle ORM + PostgreSQL
- Supabase Auth and Storage
- React Router v7

## Quick Start

1. Clone / extract this template
2. Install dependencies: `npm install`
3. Place the two background videos in `public/videos/` (see **Required Assets** below)
4. Copy `.env.example` to `.env` and fill in the Supabase and PostgreSQL credentials
5. Run database migrations: `npm run db:migrate`
6. Run the dev server: `npm run dev`
7. Build for production: `npm run build`

## Netlify Deployment

Netlify builds the frontend with `vite build` and deploys the API through the function in `netlify/functions/api.ts`. Configure these variables in the Netlify site settings before deploying:

- `APP_ID` and `APP_SECRET`
- `DATABASE_URL`
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- `OWNER_UNION_ID`
- `APP_ORIGIN`, set to the public site origin such as `https://example.com`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared production rate limiting

Apply migrations against the production database with `npm run db:migrate` from a trusted environment. Do not commit `.env` files or expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.

## Production Launch Checks

Before publishing, confirm that the production Supabase project is reachable, all committed migrations are applied, the `media` bucket exists, and the bucket policies match the intended public media behavior. Sign in with the owner account and verify that a normal user cannot open admin procedures or upload media. Submit a contact enquiry and verify it appears in the admin leads view.

Confirm direct navigation works for every public route, including property and blog detail pages. Verify browser requests use the production `APP_ORIGIN`, and inspect Netlify function logs for startup, database, authentication, and storage errors.

Verify `/api/health` returns `ok: true` after deployment. A production response reporting the `memory` rate-limit backend is not ready for launch.

Run the complete post-deployment gate with `SMOKE_URL=https://example.com npm run smoke:production` from a shell that supports environment assignment. On Windows PowerShell, use `$env:SMOKE_URL="https://example.com"; npm run smoke:production`. The command requires `/api/health` to report an Upstash rate limiter and a ready database, then checks every public route returns HTML 200.

## Configuration

Display content is defined in the page and data modules. The server persists properties, enquiries, content, users, media metadata, and gallery albums through PostgreSQL and Supabase. Environment variables are documented in `.env.example`.

- **`src/sections/Spatial.tsx`** — top hero: eyebrow, big title, subtitle, `Reserve Your Stay` / `Explore Rooms →` CTAs. Background: `/videos/sea-hotel.mp4`
- **`src/sections/Header.tsx`** — brand wordmark (`LUNAMARE`) and nav (`Rooms`, `Experiences`, `Contact`)
- **`src/sections/Philosophy.tsx`** — large quote and three uppercase tags
- **`src/sections/Works.tsx`** — heading `Rooms & Residences` and eyebrow `Featured Stays`; cards rendered from `src/data/rooms.ts`
- **`src/sections/Capabilities.tsx`** — services heading `Hotel Services`, intro paragraph, 8-item bullet grid. Background: `/videos/spatial.mp4`
- **`src/sections/Hero.tsx`** — bottom split section: left heading, form heading, and inquiry form (writes to `reservation_requests` via tRPC)
- **`src/sections/Footer.tsx`** — three office columns and contact block
- **`src/sections/Preloader.tsx`** — intro splash with the brand wordmark
- **`src/pages/RoomDetail.tsx`** — per-room page; "Reserve This Room" button writes to `reservation_requests` via tRPC
- **`src/data/rooms.ts`** — **source of truth for all six rooms** (id, title, client, img, tagline, description, features, price, priceNote, sqm, occupancy, bed)
- **`index.html`** — `<title>`
- **`api/reservation-router.ts`** — tRPC router that persists submissions

See `info.md` (outer folder) for layout character limits per field.

## Database Schema

Two tables, defined in `db/schema.ts`:

- **`users`** — Kimi OAuth-managed (id, unionId, name, email, avatar, role)
- **`reservation_requests`** — guest booking + inquiry submissions (id, userId nullable, checkInDate, checkOutDate, guests, roomType, roomId nullable, fullName, email, message, status enum, createdAt)

Room content lives on the frontend in `src/data/rooms.ts` — do not duplicate it into the database.

## Required Assets

### Videos (place in `public/videos/`)

- `/videos/sea-hotel.mp4` — full-viewport top hero. Recommended: ~10s loop, 1920×1080, coastal / seascape / luxury architecture
- `/videos/spatial.mp4` — services section background. Recommended: ~10s loop, 1920×1080, dark architectural interior

Either can be omitted — the section falls back to plain `#0b0b0b`.

### Images

Room photos come from Unsplash URLs declared in `src/data/rooms.ts`. No local images required. To use curated files, drop them in `public/images/` and edit each `room.img`.

## Project Structure

```
.
├── api/                # tRPC routers: auth, reservation. Hono server. Kimi OAuth
├── contracts/          # Shared tRPC types
├── db/                 # Drizzle schema, migrations, seed
├── public/
│   ├── images/
│   └── videos/         # sea-hotel.mp4, spatial.mp4
├── src/
│   ├── sections/       # Header, Spatial, Philosophy, Works, Capabilities, Hero, Footer, Preloader
│   ├── pages/          # RoomDetail, Login, NotFound
│   ├── data/           # rooms.ts (source of truth for rooms)
│   ├── hooks/
│   ├── providers/
│   └── App.tsx
├── Dockerfile
├── drizzle.config.ts
├── .backend-features.json  # Declares ["auth", "db"]
└── .env.example
```

## Design

- Alternating backgrounds: `#0b0b0b` (hero / services / bottom split) and `#ffffff` / `#f4f4f5` (Philosophy / Works)
- Top hero uses a vertical 0.55 → 0.25 → 0.55 black gradient; services uses a flat 60% black overlay
- Fonts: system sans-serif stack, Helvetica Neue display
- Motion: GSAP ScrollTrigger parallax, canvas glitch on the Works cards (tied to scroll speed), a rotating SVG orbital badge in the services header, a GLSL rainbow shader in the bottom section

## Notes

- **Do not duplicate `src/data/rooms.ts` into the database** — it is the single source of truth for displayed rooms; only reservation writes are persisted
- The inquiry form and each room's "Reserve This Room" button are the only frontend controls wired to the backend; header nav items are in-page scroll anchors
- The signature canvas glitch effect in `Works.tsx` reacts to scroll speed — keep it; it is the repo's identity interaction
- Do not remove `api/kimi/` — it handles OAuth
