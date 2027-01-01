# Security

The public browser bundle must contain only the Supabase URL and anon key. All owned tables have RLS. Composite foreign keys reject cross-user relationships. The progress photo bucket is private; storage policies require the first path segment to match `auth.uid()`. Read photos using short-lived signed URLs after authentication. Service workers must not cache API responses or photographs.

Public sign-up is absent from the UI; disable sign-up in Supabase Auth settings for a private production instance. Configure SMTP and test password recovery before production use. Locally, Inbucket captures recovery messages. Audit writes are trigger-owned. The current trigger still stores some unredacted fields in task/goal/appointment revision tables and requires privacy review before production data. Account export and deletion need a privileged, authenticated backend flow; they are not yet implemented.

On the new Bloom project, all 33 public tables report RLS enabled. A transactional test passed for cross-owner reads, updates, deletes, relationships, photo reads/uploads, and audit visibility; its fixtures rolled back. Supabase's security check reports zero warning-or-higher issues after `20270101213139_harden_functions.sql`. Auth flows and recovery remain unverified. The photo UI uses five-minute signed URLs and does not request public URLs.
