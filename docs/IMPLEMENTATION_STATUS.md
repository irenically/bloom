# Implementation status

Last updated: 2027-01-01. No remote database or deployment has been changed.

Repository: `https://github.com/irenically/bloom` (private). Commit `ed3e63f`; GitHub Actions Check passed on the first push. Deployment is pending a hosting choice and backend authorization.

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
- [x] `dist/404.html` generated for Pages fallback; no deployment run.

## In progress / unverified

- [ ] Browser runtime and full auth verification. Vite started locally, but the sandbox did not permit a local HTTP fetch.
- [ ] Apply migration to local Supabase; verify SQL syntax, RLS isolation, Storage policies, and audit history.
- [ ] Generate TypeScript types from the local database.
- [ ] Configure and test Auth with a local user and email recovery.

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
- [x] Git initialized and source pushed after workspace Git metadata access was approved.
- [ ] GitHub Pages requires this private repository to become public or the account to upgrade. Owner-only Sites deployment needs approval to transfer the private source to its hosting repository.
