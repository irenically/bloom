# Bloom

Mobile-first personal wellness planner. The interface starts in Russian and uses Supabase for private data.

## Local setup

1. Install Node 20+ and the Supabase CLI with Docker.
2. Run `npm install` and `supabase start`.
3. Copy `.env.example` to `.env.local`; paste the local URL and anon key printed by `supabase status`.
4. Run `supabase db reset`, then `npm run dev`.
5. In local Supabase Studio, create a user under Authentication. Public sign-up is intentionally absent from the app. Local recovery emails appear in Inbucket, whose URL is printed by `supabase status`.

Run `npm test`, `npm run build`, `npm run lint`, and `npm run e2e` for checks. A local Supabase stack is required for database and end-to-end checks.

## Deployment

Set `VITE_BASE_PATH=/repository-name/` for GitHub Pages builds. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as GitHub Actions variables or secrets. Add the Pages URL with the repository subpath and `/reset-password` to Supabase Auth redirect allowlist. Configure production SMTP before relying on password recovery. See [deployment notes](docs/DEPLOYMENT.md).

The app is under active development. The [implementation checklist](docs/IMPLEMENTATION_STATUS.md) distinguishes working code from unverified and deferred capabilities.
