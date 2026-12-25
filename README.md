# Nikah Rishta (نکاح رشتہ)

Premium Islamic matrimonial platform. Next.js (App Router) + TypeScript + Tailwind CSS v4 + Supabase (Postgres, Auth, RLS). Profiles are **text-only** — there are no image columns, uploads or storage buckets anywhere.

## Setup

1. `npm install`
2. Create a Supabase project. In **SQL Editor**, run `supabase/migrations/0001_init.sql`.
3. **Authentication → Providers → Email**: turn **off** "Allow new users to sign up" (no public registration).
4. **Authentication → Users → Add user**: create your admin (email + password).
5. Authorise that user as admin (SQL editor):
   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
6. `cp .env.example .env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings → API) plus contact settings.
7. `npm run dev` → http://localhost:3000, admin at `/admin/login`.

Scripts: `npm run dev | build | start | lint | typecheck`.

## Configuration (env vars, see `.env.example`)

`SITE_TITLE`, `SITE_DESCRIPTION`, `CONTACT_WHATSAPP` (digits, international), `CONTACT_PHONE`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL`. All read in one place: `src/lib/config.ts`.
The service-role key is **not used** and must never be added.

## Security model

| Concern | Enforcement |
|---|---|
| Visitors see only published rows | RLS policy `public reads published` |
| Contact numbers never public | Column-level `GRANT SELECT` excludes `contact_number` for `anon`/`authenticated`; admins read it only via `admin_get_contact()` RPC (checks `is_admin()`) |
| Only admins write | RLS insert/update/delete policies require `is_admin()` (membership in `admin_users`) — being signed in is not enough |
| Admin routes | `proxy.ts` redirects unauthenticated users; every admin page/action re-verifies via `getAdmin()` server-side |
| Inquiry spam | `submit_inquiry()` RPC: max 5/hour per hashed IP (DB-backed, works on serverless) + honeypot + Zod validation |
| Stats | `public_stats()` returns counts only |

## Routes

Public: `/`, `/rishtas`, `/rishtas/male`, `/rishtas/female`, `/rishtas/[id]`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt`.
Admin: `/admin/login`, `/admin/dashboard`, `/admin/rishtas`, `/admin/rishtas/add`, `/admin/rishtas/edit/[id]`, `/admin/inquiries` (extra: view contact-form messages).

Filtering (gender, age, height, city, caste, search, sort, pagination) is done in Postgres through URL query parameters, so results are shareable and work without JavaScript.

## Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Add the env vars from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your domain).
3. Deploy. In Supabase → Authentication → URL Configuration, set the Site URL to your domain.

## Project layout

`src/app` (routes; `(public)` and `admin/(panel)` groups) · `src/components/{ui,layout,public,rishtas,admin}` · `src/lib/{supabase,validations,utils,actions}` · `src/types` · `supabase/migrations`.

## Languages (English / اردو)

Visitors and admins can switch language with the button in the header (public), sidebar (admin) and login page. The choice is stored in a `lang` cookie; Urdu switches the whole page to right-to-left with a Nastaliq font. All text lives in `src/lib/i18n/en.ts` and `ur.ts` (TypeScript enforces that both have the same keys). Validation and server messages are localised too. Profile data (caste, city, etc.) is shown exactly as the admin entered it.
