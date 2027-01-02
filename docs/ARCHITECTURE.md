# Architecture

```mermaid
flowchart LR
  UI[React + Router + forms] --> GitHub[Private GitHub Project and issues: plan]
  UI --> Query[TanStack Query: personal data]
  Query --> JS[Supabase JS]
  JS --> Auth[Supabase Auth]
  JS --> DB[PostgreSQL + RLS]
  JS --> Storage[Private Storage]
  PWA[Service worker: shell only] --> UI
  Future[Future scoped integration API] --> Auth
  Future --> GitHub
```

The browser uses only the Supabase anon key and the signed-in user's session. PostgreSQL RLS and composite foreign keys enforce ownership. The PWA caches shell assets only. Data access is disabled when the backend is not configured. Domain calculations live in `src/lib/domain.ts`. The plan opens in GitHub today; the browser receives no GitHub token. A future bridge must validate the Bloom user, hold GitHub credentials server-side, scope access to the configured repository/project, and audit mutations. Legacy Supabase planning tables and records remain stored for non-destructive migration but are hidden from the primary UI.
