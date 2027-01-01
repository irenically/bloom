# Architecture

```mermaid
flowchart LR
  UI[React + Router + forms] --> Query[TanStack Query]
  Query --> JS[Supabase JS]
  JS --> Auth[Supabase Auth]
  JS --> DB[PostgreSQL + RLS]
  JS --> Storage[Private Storage]
  PWA[Service worker: shell only] --> UI
  Future[Future scoped integration API] --> Auth
```

The browser uses only the Supabase anon key and the signed-in user's session. PostgreSQL RLS and composite foreign keys enforce ownership. The PWA caches shell assets only. Data access is disabled when the backend is not configured. Domain calculations live in `src/lib/domain.ts`.
