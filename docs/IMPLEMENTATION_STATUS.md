# Implementation status

## Authenticated GitHub plan on Pages — 2027-01-02

- The dashboard reads the private plan from the Bloom Supabase project after sign-in, under a user-owned RLS policy. No GitHub issue titles or bodies are bundled into the public Pages assets.
- A `github_issue_snapshots` table and owner-only SELECT policy were applied. The initial 31 issues were loaded and the row count verified; the anonymous role has no SELECT grant.
- The existing GitHub Pages app retains its Supabase Auth flow and personal tracking screens. The plan is displayed directly on the dashboard instead of sending the user to GitHub.
- The linked schedule is configured to refresh this private row every two hours; the first unattended run has not yet been observed.


Last updated: 2027-01-02. The separate remote Bloom Supabase project has the initial and hardening migrations applied. The planning repository and Project were updated after user authorization.

Repository: `https://github.com/irenically/bloom` (public). GitHub Pages Actions run `53205240684` succeeded for commit `03f5306`; the live page was not independently fetched. An earlier owner-only Sites deployment also exists. The separate Bloom Supabase project is `wacvrjqhcufytjohlzyh`. The user authorized pausing `poka-svezhee` to create it; that project remains paused.

## GitHub planning remediation

- [x] Compared the approved January attachment with all 30 existing issues #2–31. Split the combined underwear/makeup task into #29 and new #32. Coverage and remaining gaps are recorded in [GITHUB_PLAN_AUDIT.md](GITHUB_PLAN_AUDIT.md).
- [x] Updated all 30 existing issue descriptions in place with actions and completion criteria; added one distinct makeup issue #32.
- [x] Set and read back Project Category, Priority, and relevant January start/due dates for all 30.
- [x] Linked six goals to 22 existing sub-issues and verified the links in GitHub UI.
- [x] Assigned native issue types to all 31 issues; repaired Roadmap's empty filter and configured its date fields.
- [x] Listed all 13 recurring tracking items in #30 and added an explicit month-end review checklist to #31.
- [x] Changed Bloom's primary planning links to the private GitHub Project and issue list; hid legacy Supabase plan CRUD routes. Personal tracking remains in Supabase.
- [x] Pages workflow run `53265227773` completed successfully for the planning UI commit `2766bef`; the public `/bloom/` page loaded the Bloom login screen in the browser. Authenticated navigation was not tested.
- [x] Redesigned the dashboard around the plan, active habits, upcoming appointments, and four quick actions; simplified visible module links. Build, lint, and 11 unit tests passed locally. Pages workflow run `53266295794` completed successfully for commit `12e3961`; authenticated visual review remains open.
- [ ] Finish review of `Next 30 days`, Board, and Project automation rules.
- [ ] Implement a secure authenticated read/write bridge for live private GitHub data within Bloom; direct GitHub links are the current working path.
- [ ] Create or configure all individual recurring trackers from #30 in Bloom and verify end-to-end tracking.

## Completed in code

- [x] Vite, strict TypeScript, React Router, TanStack Query, Supabase JS, PWA shell.
- [x] Russian mobile-first shell, desktop rail, dashboard, navigation, empty states.
- [x] Email/password sign-in, recovery request, and new-password UI (backend not verified).
- [x] Initial migration with core entities, RLS, composite ownership FKs, private photo bucket, audit triggers.
- [x] Basic create, read, update, delete screens for programs, categories, goals, milestones, tasks, habits and logs, specialists, locations, appointments, visits, metric definitions and entries, budgets, expenses, reviews, suggestions, products, care routines and steps, and preferences.
- [x] Relationship selectors for programs, goals, specialists, locations, and metrics.
- [x] Optional editable Hot Girl Project 2027 starter template with seven categories.
- [x] Private photo upload/read/delete UI using five-minute signed URLs (Storage isolation remains untested).
- [x] Deterministic weekly task review creation, explainable overdue suggestions, and deduplicated proposal generation.
- [x] Appointment agenda and local ICS export.
- [x] Input contract schemas for planned AI operations, with required idempotency keys on writes.
- [x] GitHub Actions check and manual Pages deployment workflows; Pages deep-link fallback.
- [x] Production build, ESLint, and 11 unit tests passed.
- [x] `dist/404.html` generated for Pages fallback; a GitHub Pages workflow run succeeded for an earlier commit.
- [x] Owner-only Sites static deployment succeeded; connected redeploy pending Auth configuration.
- [x] Bloom Supabase project created; initial and hardening migrations applied.
- [x] All 33 public tables report RLS enabled; private Storage bucket created.
- [x] Supabase security check reports zero warning-or-higher issues after hardening trigger functions.
- [x] Transactional RLS test passed for cross-owner reads, updates, deletes, relationships, photo access, and audit history; test fixtures rolled back.
- [x] Generated TypeScript database types saved in `src/lib/database.types.ts`.

## In progress / unverified

- [ ] Browser runtime and full auth verification.
- [ ] Live browser verification: automatic approval review blocked opening the owner-only Site because its sign-in redirect reached `auth.openai.com`. Sites deployment status and access policy were verified through the native tool.
- [ ] Apply migration to local Supabase when Docker and CLI are available; remote migration and RLS verification completed.
- [ ] Configure and test production Auth with a real user and email recovery. Supabase Dashboard requires manual sign-in in this browser session.

## Missing for MVP

- [ ] Photo comparisons, metrics charts, category budget totals, and richer care routine layout.
- [ ] Rich weekly review (habits, goals, budget, appointments), stored planning suggestions, adjustment approval workflow.
- [ ] Scoped AI integration API, authorization and idempotency tests.
- [ ] Data export and account deletion.
- [ ] Playwright end-to-end and database integration tests.
- [ ] Playwright execution against an authenticated local stack and mobile layout review.
- [ ] Bundle splitting; current main bundle triggers Vite's 500 kB warning.

## External blockers

- [ ] Local Supabase CLI/Docker stack is not available in the inspected environment.
- [ ] ChatGPT and Dot end-to-end integration access and production SMTP are unverified.
- [x] User authorized pausing `poka-svezhee`; Supabase reports it `INACTIVE`. No tables or data in that project were modified.
- [x] Git initialized and source pushed after workspace Git metadata access was approved.
- [x] User later authorized making the Bloom source repository public for GitHub Pages. The private planning repository remains private.
