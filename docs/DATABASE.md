# Database

Apply versioned migrations with `supabase db reset` locally. No remote migration has been run.

```mermaid
erDiagram
  auth_users ||--o{ programs : owns
  auth_users ||--o{ goals : owns
  auth_users ||--o{ tasks : owns
  programs ||--o{ goals : contains
  goals ||--o{ milestones : contains
  goals ||--o{ tasks : relates
  goals ||--o{ habits : relates
  specialists ||--o{ specialist_locations : works_at
  locations ||--o{ specialist_locations : hosts
  specialists ||--o{ appointments : attends
  locations ||--o{ appointments : hosts
  appointments ||--o| visit_records : results_in
  metric_definitions ||--o{ metric_entries : records
  appointments ||--o| expenses : actual_expense
  care_routines ||--o{ care_routine_steps : contains
  products ||--o{ care_routine_steps : used_in
```

All user records include `user_id`. Composite foreign keys on `(related_id, user_id)` reject cross-owner relationships. Event tables preserve revisions and appointment history. Audit events are insert-only through a security-definer trigger and readable only by the owner. Deleting a user cascades owned records. Most entity relationships restrict deletion; specialist and location references on appointments are nullable to preserve historical visits. Photographs use a private bucket with a user-ID path prefix.

TypeScript database types were generated from the new Bloom Supabase project into `src/lib/database.types.ts`. Refresh them after migrations with `supabase gen types typescript --local > src/lib/database.types.ts` when a local stack is available.
