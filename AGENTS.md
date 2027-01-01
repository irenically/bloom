# Bloom working rules

- Preserve the user's product brief and Russian UI; keep code and documentation in English.
- Keep database migrations as the schema source of truth. Never mutate a remote Supabase database or deploy without explicit authorization.
- Do not add a service-role key, database password, or management token to browser code.
- Require ownership validation on both records and relationships; keep RLS on all user data.
- Keep AI suggestions distinct from approved changes. Do not claim external bookings or integrations without verification.
- Update `docs/IMPLEMENTATION_STATUS.md` after each phase and report test evidence accurately.
- Use small commits when Git is available; avoid destructive Git operations.
