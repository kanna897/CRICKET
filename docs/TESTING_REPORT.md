# CrickPulse Testing and Stabilization Report

## Phase 1 — BS-0 baseline

**Captured:** 2026-12-20  
**Commit:** `9d94e2680b556322183e84dc477f1e785145212f`  
**Branch:** `main`  
**Local runtime:** Node `v24.14.0`, npm `11.9.0`  
**Canonical CI runtime:** Node 22  
**Framework:** Next.js `16.2.12`, React `19.2.4`, TypeScript `5.9.3`

### Non-secret environment contract

Present locally: public Supabase URL/key and Cloudinary cloud/key/secret.  
Absent locally: service-role key, Turnstile site/secret keys, and Sentry DSN. Values were not printed.

The absent keys limit local verification of privileged APIs, public-registration CAPTCHA, and Sentry. Those checks must use an approved staging/CI environment. No production secret will be copied into documentation or test output.

### Baseline commands and results

| Command | Result | Evidence |
|---|---|---|
| `npm test` | Failed | 136 total: 134 passed, 2 commentary contract failures |
| `npm run typecheck` | Passed | No compiler errors |
| `npm run lint` | Failed | 6 errors, 10 warnings |
| `npm run build` | Failed/inconclusive | Turbopack internal process panic while creating a loader process in the managed sandbox |

### Baseline defects

1. Chase commentary wording differs from the tested broadcast contract.
2. Milestone commentary casing/partnership wording differs from the tested contract.
3. Landing page calls `Date.now()` during render.
4. Delete dialogs synchronously reset state in effects.
5. Batter-retirement RPC uses explicit `any` casts.
6. Ten hook/unused/import warnings require review.
7. Production build reproducibility needs Node 22 CI/Vercel comparison; the local panic is not yet proven to be an application defect.
8. Public privacy/RLS review is required for player contact fields.

### BS-0 conclusion

Baseline is recorded and reproducible for tests, types, and lint. Build failure is reproducible in the managed local environment and is classified as environment-or-application undetermined until BS-4. No dependency, production configuration, database, or production data was changed.

## Implementation status

| Package | Result and evidence |
|---|---|
| BS-0 | Recorded installed dependency and runtime versions, environment-key presence and known baseline failures. Clean Node 22 CI verification remains outstanding. |
| BS-1 | Prepared an anonymous player contact grant migration and added privacy contract tests. Public auction now requests explicit fields, excluding phone and registration IDs. The migration is unapplied. Authenticated contact access and auction database and Realtime exposure remain open. |
| BS-2 | Restored the existing chase and milestone commentary contract. All tests passed after the change. |
| BS-3 | ESLint completed with zero errors and warnings. TypeScript passed. Changes cover the landing-page snapshot clock, delete-dialog reset, typed retirement RPC and existing warnings. The retirement type was checked against the versioned SQL signature. |
| BS-4 | The sandbox build reproduced a Windows junction failure. Two Windows production builds passed outside the sandbox, including the final application changes. The quality workflow now includes lint. CI on Node 22 and Vercel preview results for these changes remain outstanding. |
| BS-5 | Reviewed admin guards, organizer management, self-service password handling and scoring policies. The staging authorization matrix is pending. See SECURITY.md. |
| BS-6 | Verified live policies and effective column grants on the linked Supabase database using catalog reads. No record data or database changes were required. Staging migration application and role verification remain pending. |
| BS-7 | Deployed health endpoint returned HTTP 200. Database and Realtime probes reported healthy at 359 ms and 266 ms respectively. This verifies the deployed probes. App-level reconnect tests and monitor delivery remain pending. |
| BS-8 | 140 of 140 local tests passed, including 10,000 simulated deliveries, auction contracts and four privacy tests. Local Playwright smoke checks returned 5 passed and 1 expected skip for the mobile-only overflow test on desktop. The sandboxed browser had exited before assertions. The successful retry used headless Edge outside the sandbox. Authenticated scoring, concurrent sale and Realtime staging runs are pending. |
| BS-9 | Phase 1 release approval is pending staging validation and resolution of the remaining privacy findings. |

## Change inventory

- Commentary contract in `lib/commentary.ts`.
- Local lint and state fixes in the landing page, match client, admin scorecard, delete dialogs, hall of fame and tournament statistics dashboards, browser shim and two maintenance scripts.
- Retirement RPC typing in `features/scoring/api.ts` and `types/database.types.ts`.
- Public and organizer auction projections in `components/live-auction-dashboard.tsx` and `features/auction/types.ts`.
- Anonymous grant migration under `supabase/migrations` and four privacy contracts in `tests/public-player-privacy.test.mjs`.
- Lint step in `.github/workflows/quality.yml`. Production deployment and data changes remain subject to owner approval.

## Phase 2 entry recommendation

First close the contact-access findings using a staging Supabase project and synthetic players. Verify the owner, organizer, scorer and public access matrix alongside scoring, auction and Realtime regressions. Then obtain approval for any production migration and deployment. Start the design system only after Phase 1 sign-off.

## Staging preparation

The dedicated Supabase project is `luegwifsmzbnhytxdffr`. The E2E guard
requires that exact origin and checks the distinct production reference
`tmocgrropcvfapmzwkbd`. Full E2E checks the application's staging marker
before it seeds data. See [setup instructions](../e2e/README.md).

| Check | Result |
|---|---|
| Local unit and contract tests, TypeScript and ESLint | Passed on Node 24. The 142 tests include staging configuration and inherited credential checks. |
| Staging build with inherited Cloudinary configuration | Expected refusal at Next.js configuration load. No upload request was sent. |
| Staging migration history and schema inventory | Blocked by Supabase connector permissions. The staging project was absent from the connector's project list. |
| Staging migration application and test fixtures | Pending. No migration or fixture write was attempted. |
| Node 22 and full Playwright E2E | Workflow prepared. Requires GitHub staging secrets, validated schema and the explicit E2E opt-in. |
| Vercel Preview | Automatic deployments are disabled. Preview checks require environment verification and approval to deploy. |
| Real Cloudinary integration | Pending an isolated product environment. |

The migration history has duplicate legacy versions `03` and `04` and
includes historical tournament-data corrections. Inspect the staging schema
and history, then validate a schema-only bootstrap on an empty database
before applying the candidate contact migration
`20261220194500_protect_public_player_contact.sql`. Do not use the linked CLI
project for this bootstrap. The privacy, scoring, auction concurrency and
Realtime checks remain open.
