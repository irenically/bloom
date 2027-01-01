# Security

The public browser bundle must contain only the Supabase URL and anon key. All owned tables have RLS. Composite foreign keys reject cross-user relationships. The progress photo bucket is private; storage policies require the first path segment to match `auth.uid()`. Read photos using short-lived signed URLs after authentication. Service workers must not cache API responses or photographs.

Public sign-up is absent from the UI; disable sign-up in Supabase Auth settings for a private production instance. Configure SMTP and test password recovery before production use. Locally, Inbucket captures recovery messages. Audit writes are trigger-owned. The current trigger still stores some unredacted fields in task/goal/appointment revision tables and requires privacy review before production data. Account export and deletion need a privileged, authenticated backend flow; they are not yet implemented.

RLS, storage isolation, audit behavior, and auth flows have not been tested against a running database in this environment. The photo UI uses five-minute signed URLs and does not request public URLs.
