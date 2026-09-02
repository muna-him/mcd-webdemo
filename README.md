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

Display content and dynamic database resources are defined across the page components and database schema. The server persists properties, enquiries, content, users, media metadata, and gallery albums through PostgreSQL and Supabase. Environment variables are documented in `.env.example`.

- **`src/pages/Home.tsx`** — hero section, property matchmaker, search widget, stats counter, services, testimonials, and live activity ticker.
- **`src/sections/Header.tsx`** — brand header, desktop and mobile navigation, and WhatsApp concierge launcher.
- **`src/sections/Footer.tsx`** — office details, regional contacts, social links, and newsletter signup.
- **`src/pages/Projects.tsx`** & **`src/pages/PropertyDetail.tsx`** — dynamic property catalog and rich listing details.
- **`src/pages/admin/`** — complete CMS dashboard for properties, leads, blog, media, pages, and users.
- **`api/router.ts`** — root tRPC router wiring all backend procedures.

## Database Schema

Defined in `db/schema.ts` (10 core tables):

- **`users`** — Supabase Auth profiles & roles (`user`, `admin`)
- **`properties`** — Real estate listings with specs, images, floor plans, and pricing
- **`enquiries`** — Client inquiry leads linked to properties
- **`blog_posts`** — Market updates and articles
- **`testimonials`** — Client ratings and reviews
- **`faqs`** — Categorized FAQ items
- **`jobs`** — Career openings and requirements
- **`pages`** — Custom CMS page contents
- **`media`** — File registry backed by Supabase Storage
- **`gallery_albums`** — Categorized photo albums
- **`activity_logs`** — Audit trail of administrative actions

## Required Assets

### Videos (placed in `public/videos/`)

- `/videos/hero-video.mp4` — main homepage background video.

### Images

- Place brand logos and assets in `public/images/`. Public uploaded media files are served via Supabase Storage.

