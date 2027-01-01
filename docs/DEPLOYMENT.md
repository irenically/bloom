# Deployment

GitHub Pages is a static host. Build with `VITE_BASE_PATH=/REPOSITORY/`; Vite applies this to assets and React Router basename. The build copies `index.html` to `404.html` so Pages can render deep links, including password recovery, after a refresh (the HTTP status is still 404). Set Supabase Auth site URL and redirect allowlist for the exact Pages origin and subpath. Configure private Auth registration and production SMTP. Never publish service-role credentials. Run migrations separately and explicitly; CI must not modify a remote database.

The current GitHub repository is private. GitHub Pages is unavailable for private repositories on this account without an upgrade. An owner-only Sites deployment is an alternative, pending authorization to transfer the source to its Cloudflare-backed repository. No production backend is configured.
