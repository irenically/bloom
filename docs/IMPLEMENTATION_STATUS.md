# Implementation status

Last updated: 2027-01-01. No remote database has been changed.

Repository: `https://github.com/irenically/bloom` (private). GitHub Actions Check passed on prior pushes. Owner-only Sites deployment succeeded at `https://bloom-irenically.irena-jureviciute.chatgpt.site`; Sites confirms owner-only access. The separate Bloom Supabase project `wacvrjqhcufytjohlzyh` was created at the quoted zero monthly cost after the user authorized pausing `poka-svezhee`. The latter remains paused and may be unavailable to its users.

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
- [x] `dist/404.html` generated for Pages fallback; no GitHub Pages deployment run.
- [x] Owner-only Sites static deployment succeeded; connected redeploy pending Auth configuration.
- [x] Bloom Supabase project created; initial and hardening migrations applied.
- [x] All 33 public tables report RLS enabled; private Storage bucket created.
- [x] Supabase security check reports zero warning-or-higher issues after hardening trigger functions.
- [x] Transactional RLS test passed for cross-owner reads, updates, deletes, relationships, photo access, and audit history; test fixtures rolled back.
- [x] Generated TypeScript database types saved in `src/lib/database.types.ts`.

## In progress / unverified

- [ ] Browser runtime and full auth verification. Vite started locally, but the sandbox did not permit a local HTTP fetch.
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
- [x] GitHub Pages requires this private repository to become public or the account to upgrade. User authorized owner-only Sites/Cloudflare source transfer instead.
