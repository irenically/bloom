# Bloom

Mobile-first personal wellness planner. The interface starts in Russian. The private GitHub Project and issues hold the plan; Supabase holds personal tracking, appointments, expenses, reviews, and photos. The current app opens private planning pages in GitHub, so the owner must be signed in to GitHub. Live private issue sync inside Bloom is not implemented yet.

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

## January plan

The approved January 2027 plan was checked against every existing issue in the private planning repository. See [coverage and remaining work](docs/GITHUB_PLAN_AUDIT.md). `VITE_GITHUB_PROJECT_URL` and `VITE_GITHUB_ISSUES_URL` can point Bloom at a later project without changing source code. These are public URL settings, not credentials.
