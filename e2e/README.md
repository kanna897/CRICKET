# Playwright E2E suite

Start the application in one terminal, then run Playwright in another:

```bash
npm run dev
# second terminal
npm run test:e2e
```

CI can set `E2E_BASE_URL` to an already-running preview deployment.

The full suite creates or reuses three marked synthetic Supabase Auth accounts
and creates fresh cricket fixtures. Global teardown removes the run's
tournaments through the authenticated deletion RPC. Accounts and reusable
team and player records can persist in staging.
Use a non-production Supabase project and set:

```text
E2E_RUN_FULL=true
E2E_SUPABASE_SERVICE_ROLE_KEY=...
E2E_STAGING_PROJECT_REF=...
PRODUCTION_SUPABASE_PROJECT_REF=...
E2E_ADMIN_EMAIL=...
E2E_ADMIN_PASSWORD=...
E2E_ORGANIZER_EMAIL=...
E2E_ORGANIZER_PASSWORD=...
E2E_SCORER_EMAIL=...
E2E_SCORER_PASSWORD=...
```

Never prefix the service-role key with `NEXT_PUBLIC_`. The seed client exists
only in Playwright's Node process; it is never bundled into the application.
Use `E2E_STAGING_PROJECT_REF=luegwifsmzbnhytxdffr` and
`PRODUCTION_SUPABASE_PROJECT_REF=tmocgrropcvfapmzwkbd`. The runner also
checks the exact staging origin in `NEXT_PUBLIC_SUPABASE_URL`. Use three
distinct `e2e-*@example.test` addresses and unique passwords.

## GitHub staging CI

In the GitHub `staging` environment, restrict deployments to the `staging`
branch and add these environment secrets:

- `STAGING_SUPABASE_ANON_KEY`
- `STAGING_E2E_SUPABASE_SERVICE_ROLE_KEY`
- `STAGING_E2E_ADMIN_EMAIL`, `STAGING_E2E_ADMIN_PASSWORD`
- `STAGING_E2E_ORGANIZER_EMAIL`, `STAGING_E2E_ORGANIZER_PASSWORD`
- `STAGING_E2E_SCORER_EMAIL`, `STAGING_E2E_SCORER_PASSWORD`

Set the `STAGING_RUN_FULL_E2E` environment variable to `true` after the
staging migrations and secrets are ready. The workflow runs on pushes to
`staging` and starts a fresh local app for E2E. For a local equivalent, use
Node 22, the staging URL and anon key, `CRICKPULSE_STAGING=1`,
`E2E_START_LOCAL=true`, and the full E2E variables above. Run `npm ci`,
`npm run build`, `npx playwright install msedge`, and `npm run test:e2e`.
Use an isolated shell or checkout with staging-only environment files.

## Vercel Preview

For Preview scoped to the `staging` branch, set
`CRICKPULSE_STAGING=1` and keep the configured staging
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Set
`NEXT_PUBLIC_SITE_URL` to the eventual Preview origin if a canonical URL
is needed. The staging build rejects inherited Cloudinary credentials and
presets, the application service-role key and production integration variables
listed in `lib/staging-environment.ts`. If shared Preview variables prevent
this isolation, use an isolated Vercel environment before requesting a build.
The mock returns a bundled placeholder and does not store uploaded bytes.
Hosted registration CAPTCHA, generated-image fidelity and Cloudinary
integration are outside this mock's coverage.

Automatic Vercel deployments remain disabled for the branch. Following owner
approval and environment verification, use `E2E_BASE_URL` for the approved
staging-backed Preview. Keep E2E credentials in the runner.

The full suite covers admin login, tournament/team/player creation, organizer
and scorer authorization, live match setup, scoring, undo, innings and match
completion, auction controls, public live score, and signed-out access.
