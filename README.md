# SportsNow (Next.js)

Sports news web app inspired by Sportskeeda, built with Next.js App Router.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

## Supabase backend setup

This app reads stories from Supabase when environment variables are set; otherwise it falls back to `data/stories.json`.

1. Copy env template:

```bash
cp .env.example .env.local
```

2. Fill `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. In Supabase SQL editor, run:

- `supabase/schema.sql`
- `supabase/seed.sql`

## API

The app exposes a backend endpoint:

- `GET /api/stories?category=Football&q=transfer&page=1&limit=4`

Response includes hero story, trending/latest buckets, paginated feed, and paging metadata.
