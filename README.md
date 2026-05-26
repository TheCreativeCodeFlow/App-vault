# Application Vault

Premium interactive application vault built with Next.js, TypeScript, Tailwind, and Supabase.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase (Auth + DB + Storage)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
copy .env.example .env.local
```

3. Fill in `.env.local` values:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. In Supabase SQL editor, run:

- `supabase/schema.sql`

5. Configure Google OAuth in Supabase:

- Auth > Providers > Google (enable)
- Set redirect URL to `http://localhost:3000/auth/callback`

6. Start dev server:

```bash
npm run dev
```

## Required Session Rule

This project enforces a 24-hour session max using a `vault_login_at` cookie. Expired users are redirected from protected routes.

## Routes

- `/` landing page with locked app cards
- `/apps/[id]` authenticated app details + analytics + download
- `/admin` admin dashboard (profile role must be `admin`)
