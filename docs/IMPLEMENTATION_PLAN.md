# CrickPulse 2.0 Phase 1 — Baseline Stabilization Plan

**Status:** Proposed for owner review; no code work has started  
**Depends on:** Approved audit and `docs/ARCHITECTURE.md`  
**Out of scope:** Website redesign, Android development, Ground Scoreboard implementation, new product features, Player Trade, production deployment without owner approval.

## 1. Phase outcome

Deliver a reproducible green baseline that preserves the current CrickPulse product and production data. Phase 1 ends with a reviewed stabilization report, not a redesign.

## 2. Working principles

- Make the smallest safe change that resolves each verified defect.
- Add/adjust a regression test before or with every behavior fix.
- Do not mix UI redesign with stabilization commits.
- Do not modify production data to test a fix.
- Use the existing Supabase backend and atomic RPCs.
- Keep Player Auction working; never add Player Trade.
- Stop and request approval before any production migration, auth configuration change, or deployment.

## 3. Work packages and order

### BS-0 — Reproduce and freeze the baseline

**Purpose:** Ensure later results are attributable to Phase 1 changes.

Actions:

1. Record commit, Node/npm versions, OS, relevant non-secret environment-key presence, and Vercel project linkage.
2. Run `npm ci` in a clean disposable worktree/environment where practical.
3. Run unit tests, typecheck, ESLint, and production build independently and retain logs.
4. Compare local failure with GitHub Actions and Vercel build results.
5. Do not update dependencies during reproduction.

Deliverable: baseline section in `docs/TESTING_REPORT.md`.

Exit criteria: every current failure has a reproducible issue record or is classified as environment-specific.

Rollback: none; read-only diagnostics and documentation.

### BS-1 — Fix public player phone-number exposure

**Priority:** Critical

Current evidence:

- The public player page already selects a safe column allow-list.
- `components/modern-player-profile.tsx` renders `player.phone_number`; it is currently used from the authenticated admin player-detail page, but the component name/contract does not encode that privacy boundary.
- Public RLS/grants for the `players` table must still be checked because direct Supabase access could expose columns even when the page query is safe.

Planned actions:

1. Trace every public query, component, metadata generator, export, and poster that accesses `phone_number`/`contact_number`.
2. Keep contact rendering only in explicitly authenticated admin components.
3. Introduce/confirm a public-safe player projection or view if column-level/RLS review shows direct table access can expose phone numbers.
4. Add contract tests proving public player routes and serialized output contain no contact field/value.
5. Verify organizer/master-admin screens retain authorized access.

Likely files:

- `app/[locale]/(public)/players/[id]/page.tsx`
- `components/modern-player-profile.tsx`
- `app/[locale]/admin/players/[id]/page.tsx`
- `lib/seo.ts` and public export/poster paths if applicable
- Supabase policy/grant migration only if staging verification proves it necessary
- New/updated privacy contract tests

Exit criteria:

- No public UI, metadata, network response, or anonymous query exposes a phone/contact number.
- Authorized admin view still works.
- Regression tests pass.

Rollback: revert application projection/component change; if a grant migration is required, provide a compensating grant migration tested on staging.

### BS-2 — Resolve failing commentary tests

**Priority:** High

Decision needed during implementation: the existing tests define the approved public commentary contract unless the owner explicitly approves the newer wording. Default plan is to restore the tested concise broadcast format.

Actions:

1. Compare generator output with live UI/voice consumption.
2. Resolve chase equation wording and milestone casing/partnership wording.
3. Keep commentary under the tested length and preserve no-ball/boundary behavior.
4. Add edge cases for singular/plural balls, one run, zero balls, 100 milestone, and localized display boundaries if applicable.

Likely files: `lib/commentary.ts`, `tests/commentary.test.mjs` only when adding coverage rather than weakening assertions.

Exit criteria: all commentary tests pass and no existing scoring test regresses.

Rollback: isolated commentary commit can be reverted without database impact.

### BS-3 — Eliminate ESLint errors and review warnings

**Priority:** High

Known errors:

1. Render-time `Date.now()` in the public landing page.
2. Synchronous modal state resets inside effects in match/tournament deletion dialogs.
3. Explicit `any` around `record_batter_retirement` RPC.

Planned fixes:

- Replace impure render-time clock calculation with a stable server/load boundary or explicit state initialized outside render; preserve the 48-hour champion behavior.
- Reset deletion modal state through mount/key/open-event structure rather than cascading effect updates; preserve confirmation safety.
- Regenerate or extend database types for `record_batter_retirement`, then use a typed RPC call; do not hide it with lint suppression.
- Review all ten warnings. Fix safe dependency/unused issues; document any intentionally retained exception with narrowly scoped rationale.

Likely files:

- `app/[locale]/(public)/page.tsx`
- `components/delete-match-modal.tsx`
- `components/delete-tournament-modal.tsx`
- `features/scoring/api.ts`
- `types/database.types.ts` if live-schema type regeneration supplies the RPC
- Hook-warning target components and scripts

Required regression tests:

- Champion moment cutoff remains stable.
- Delete confirmation resets correctly on each new target/open.
- Delete cannot execute without exact confirmation.
- Batter retirement still records and updates the scorer.

Exit criteria: `npm run lint` exits zero; no new warnings are introduced; TypeScript and unit tests remain green.

Rollback: separate commits per issue group.

### BS-4 — Diagnose and fix production build reproducibility

**Priority:** High

Current failure: local sandbox build ended with a Turbopack internal “creating new process” panic. This is not yet proven to be an application-code defect.

Diagnostic order:

1. Run clean `npm ci` and build on Node 22 in GitHub Actions/approved local environment.
2. Inspect the Turbopack panic log and identify the loader/module being evaluated.
3. Compare CI, Vercel, and sandbox behavior.
4. Validate Next.js 16.2.12 bundled documentation before changing config or build conventions.
5. Check OCR/ONNX/Turbopack aliases, browser shims, Sentry wrapper, and environment availability.
6. Prefer an application/config fix supported by Next.js documentation. Do not pin/downgrade/upgrade Next.js without a separate dependency-impact proposal.

Likely files only if evidence requires change:

- `next.config.ts`
- `lib/browser-empty.ts`
- OCR/ONNX import boundary
- `.github/workflows/quality.yml`
- environment verification scripts

Exit criteria:

- Two consecutive clean production builds pass in the canonical environment.
- CI build and Vercel preview build pass with the same commit.
- No secret is required at browser-build time beyond the documented public contract.

Rollback: config changes isolated and reverted if they do not resolve the reproduced failure.

### BS-5 — Authentication and permission review

**Priority:** Critical/high

Actions:

1. Produce `docs/SECURITY.md` with a route × role × operation matrix.
2. Map `profiles.role` values to `user_roles.role` values and identify every legacy compatibility path.
3. Review localized admin layout guards, login/callback/password flows, API routes, Supabase Edge Functions, and destructive RPCs.
4. Verify every service-role route first authenticates the caller and then enforces master-admin/ownership scope.
5. Verify scorer assignment and scoring lock at route, RLS, and RPC levels.
6. Verify hidden tournaments and their children cannot leak through alternate public queries.
7. Add negative tests: anonymous, organizer A accessing organizer B, scorer accessing unassigned match, and organizer calling master-admin API.

Review targets:

- `proxy.ts`
- `app/[locale]/admin/layout.tsx`
- `lib/application-role.ts`, `lib/rbac.ts`, `hooks/useRBAC.ts`
- `app/api/admin/**`, `app/api/account/**`, `app/api/media/**`
- `supabase/functions/**`
- RLS/RPC migrations, especially `07_three_role_security.sql`, `08_scoring_integrity_and_audit.sql`, auction, visibility, and deletion migrations

Exit criteria:

- One documented authoritative permission matrix.
- No privilege escalation in targeted tests.
- Existing organizer/master-admin/scorer workflows still function.

Database impact: review first. Any required RLS repair becomes a separately approved, idempotent staging migration with rollback.

### BS-6 — Supabase RLS and schema verification

**Priority:** Critical/high

Actions:

1. Compare live schema/policies/functions/grants with migration history using read-only tooling.
2. Confirm RLS enabled for all exposed tables.
3. Verify anon/authenticated table and column grants, particularly `players`, `player_registrations`, `profiles`, `auction_team_purses`, audit tables, and push subscriptions.
4. Verify security-definer functions have safe `search_path`, explicit authorization, and restricted execute grants.
5. Confirm atomic scoring/undo and auction sale functions match generated types and current app calls.
6. Check duplicate historical migration effects without rewriting applied files.
7. Regenerate `types/database.types.ts` from the verified staging/live schema only through the approved workflow.

Deliverables:

- Security/RLS matrix and deviations in `docs/SECURITY.md`.
- Database impact/rollback record in `docs/DATABASE_IMPACT.md`.

Exit criteria: no unresolved critical/high RLS finding; all schema contract tests pass.

### BS-7 — Database and Realtime health verification

**Priority:** High

Actions:

1. Verify required environment variables by presence/format without printing values.
2. Run `/api/health` against an approved preview/staging deployment and production read-only endpoint.
3. Confirm database probe, realtime probe, version, latency, and request IDs.
4. Inspect scheduled monitor status and alerts without changing production settings.
5. Test realtime subscribe/unsubscribe/reconnect on a staging match and staging auction session.
6. Confirm failures are redacted and bounded by timeout.
7. If production remains degraded, separate configuration, network, paused-project, quota, and RLS causes before proposing changes.

No health verification may create/delete production cricket data. A dedicated staging fixture should be used for event-level tests.

Exit criteria:

- Staging database and realtime checks are healthy.
- Production read-only health is healthy, or a concrete owner-visible infrastructure blocker and recovery action are documented.
- Scheduled monitoring correctly detects the result.

### BS-8 — Scoring and Auction regression protection

**Priority:** High

Scoring tests:

- Runs 0–6, wides, no-balls, byes, leg-byes, wickets, legal balls, strike rotation, innings transition, revised target, retirement, undo, retry idempotency, completion lock, and assigned-scorer denial.

Auction tests:

- Configure purse, sell, reject overspend, reject duplicate sale, unsold, reopen, automatic squad/team assignment, history, concurrent sale attempt, and public realtime update.

Actions:

1. Preserve current unit/stress tests.
2. Add database integration tests against staging/local Supabase where needed.
3. Run focused authenticated Playwright scoring and auction specs.
4. Do not alter auction functionality beyond a verified stabilization defect.

Exit criteria: critical scoring and auction suites pass repeatedly with no production data use.

### BS-9 — Final quality gate and stabilization report

Actions:

1. Run the full quality pipeline from a clean install.
2. Run authenticated targeted E2E on staging.
3. Re-run public privacy and role-negative tests.
4. Verify production/preview health.
5. Document files changed, schema/API impact, tests and exact results, known limitations, and rollback instructions in `docs/TESTING_REPORT.md` and `docs/CHANGELOG.md`.
6. Present Phase 1 report for owner approval.

Mandatory gate:

| Gate | Required result |
|---|---|
| Unit/contract tests | 100% pass |
| TypeScript | Pass |
| ESLint | Pass with no errors; warnings resolved or explicitly accepted |
| Production build | Two clean passes + preview build |
| Privacy contract | Anonymous users cannot access contact data |
| Role/RLS tests | All positive and negative cases pass |
| Database/realtime health | Healthy or documented external blocker accepted by owner |
| Scoring regression | Pass |
| Auction regression | Pass |
| Production data safety | No destructive test or unapproved migration/deployment |

Phase 1 is not complete until the owner approves this report.

## 4. Proposed change grouping

For reviewability, implementation should use small logical commits/work batches:

1. Privacy regression and public-safe player contract.
2. Commentary contract/tests.
3. ESLint purity/modal/type fixes.
4. Build reproducibility/config fix if required.
5. Auth/RLS tests and documentation.
6. Approved RLS migration, only if required.
7. Health/realtime verification and monitoring adjustments, only if required.
8. Scoring/auction regression additions.
9. Final reports.

No commit should mix branding/redesign work with Phase 1.

## 5. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Fix changes cricket behavior | Characterization tests before change; scoring suite after each batch |
| RLS fix blocks legitimate organizers | Role matrix, staging test accounts, positive and negative tests, rollback migration |
| Build panic is sandbox-only | Reproduce in clean CI/Vercel before config changes |
| Phone removal breaks admin workflow | Separate public-safe and admin-full contracts |
| Offline queue duplicates deliveries | Preserve client event IDs and RPC idempotency; targeted reconnect tests |
| Auction race oversells/overspends | Database transaction/locking tests; retain RPC boundary |
| Production health check mutates data | Read-only probes; event testing only on staging |
| Scope drifts into redesign/Android | AGENTS phase gate and owner review before next phase |

## 6. Owner approvals required during Phase 1

The plan itself authorizes no production mutation. Additional owner approval is required before:

- Applying any database/RLS migration to production.
- Changing production Supabase Auth settings or roles.
- Rotating credentials or changing monitoring destinations.
- Deploying Phase 1 changes to production.
- Upgrading/downgrading Next.js or another major dependency.
- Starting website redesign, scoreboard implementation, or Android development.

## 7. Review decision requested

Approve, amend, or reject this Phase 1 plan. After explicit approval, implementation begins with BS-0 and BS-1 only, then proceeds in order with evidence reported at each gate.
