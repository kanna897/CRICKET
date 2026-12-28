# CrickPulse 2.0 Architecture

**Status:** Proposed for owner review  
**Current phase:** Phase 1 — Baseline Stabilization planning  
**Approved constraints:** Existing Supabase backend and production data are preserved; Player Trade is excluded; Player Auction is retained and improved; website redesign and Android development remain blocked until Phase 1 approval and completion.

## 1. Architecture objectives

Phase 1 does not introduce a new product architecture. It makes the current architecture trustworthy enough to support the later design system, website redesign, scoreboard, and Android client.

The stabilization architecture must:

1. Keep Supabase PostgreSQL as the single source of truth.
2. Preserve working routes, scoring rules, auction behavior, and production records.
3. Enforce authorization in PostgreSQL RLS/RPCs and privileged server routes, not only in the UI.
4. Keep public cricket data separate from private organizer/player data.
5. Use atomic, retry-safe database operations for scoring and auction state changes.
6. Make typecheck, lint, unit tests, production build, security checks, and targeted E2E tests release gates.
7. Diagnose production database/realtime health without destructive writes.

## 2. System context

```text
Public browser / Organizer browser / Scorer browser
                    |
          Next.js 16 application
       public UI | admin UI | API routes
             |              |
        anon/user JWT   server credentials
             |              |
         Supabase Auth + PostgreSQL + RLS/RPC
             |              |
      Supabase Realtime   Cloudinary media
             |
    Public live score / Auction viewers
```

Later clients—Ground Scoreboard and Android—must consume the same authorized queries, RPCs, and realtime events. They must not create another database or duplicate the scoring engine.

## 3. Repository boundaries

| Boundary | Responsibility |
|---|---|
| `app/[locale]/(public)` | Read-only public cricket experience and controlled public registration |
| `app/[locale]/admin` | Authenticated organizer/master-admin workflows |
| `app/api` | Privileged account, media, monitoring, export, and finalization operations |
| `features/scoring` | Scoring orchestration and scorer UI |
| `features/auction` | Auction domain UI/types/helpers |
| `components` | Shared presentation and composed product modules |
| `lib` | Platform clients, domain calculations, authorization, monitoring, media, and utilities |
| `supabase/migrations` | Versioned schema, RLS, RPC, trigger, and data migrations |
| `types/database.types.ts` | Generated live-schema contract |
| `tests` / `e2e` | Unit, contract, stress, role, and workflow verification |

Phase 1 may refactor code only where needed to fix a verified defect or make a quality gate pass. It must not perform broad UI restructuring.

## 4. Data ownership and trust boundaries

### Public data

- Active tournament identity and public configuration.
- Public teams, player cricket identity, fixtures, scores, commentary, points, statistics, and public auction state.
- Public data must exclude phone numbers, private registration data, user identifiers, internal audit data, and administrative notes.

### Organizer-scoped data

- Tournament configuration and ownership.
- Player contact data and pending registrations.
- Team/player/match management.
- Auction configuration and management.
- Scoring operations for authorized tournaments/matches.

### Master-admin data

- Organizer accounts and global administrative operations.
- Cross-tournament management and system-level reports.
- Service-role operations must be available only after explicit server-side master-admin verification.

### Service-only data

- Supabase service-role key, Cloudinary secrets, Turnstile secret, monitoring credentials, backup credentials, and private rate-limit state.
- These values never enter client bundles, public responses, logs, or documentation.

## 5. Authentication and authorization architecture

The current repository contains two role vocabularies:

- Application profile roles: `master_admin`, `organizer` with legacy mappings from `admin` and `super_admin`.
- Tournament RBAC roles: `super_admin`, `tournament_admin`, `scorer`, `viewer` in `user_roles`.

Phase 1 will document one authoritative permission model without destructive role migration:

| Capability | Public | Organizer | Assigned scorer | Master admin |
|---|---:|---:|---:|---:|
| Read active public cricket data | Yes | Yes | Yes | Yes |
| Submit enabled player registration | Yes | Yes | Yes | Yes |
| Read contact/registration data | No | Owned tournaments | Assigned scope only if required | Yes |
| Manage owned tournament | No | Yes | No | Yes |
| Score assigned/owned match | No | Owned scope | Assigned scope | Yes |
| Manage auction | No | Owned scope | No unless explicitly assigned later | Yes |
| Manage organizers | No | No | No | Yes |
| Use service-role operations | No | No direct access | No | Server route after master verification |

Enforcement layers:

1. Route/layout guard for user experience and early rejection.
2. Server API authorization for privileged operations.
3. PostgreSQL RLS for every exposed table.
4. Security-definer RPC validation for atomic privileged transactions.
5. Audit log for destructive, scoring, upload, and account operations.

UI checks are never considered an authorization boundary.

## 6. Privacy architecture

Public player queries use an explicit allow-list of safe columns. Phone/contact fields are never fetched for public player pages and are never passed to public components or metadata.

Phase 1 privacy rule:

```text
Public player identity = name, photo, cricket role/styles, team, public statistics
Private player identity = phone/contact, registration notes, reviewer data, internal IDs/audit details
```

Admin player components may display contact data only after the enclosing route is authenticated and authorized. Public registration status must continue using its rate-limited lookup rather than exposing registration rows.

## 7. Scoring architecture

The browser scorer prepares a typed delivery command. PostgreSQL `record_scoring_delivery` performs the authoritative atomic write and derived state changes. `client_event_id` provides retry safety, and scoring audit triggers preserve a history. Undo uses the dedicated RPC.

Phase 1 rules:

- Do not rewrite cricket calculations while resolving quality errors.
- Preserve delivery idempotency and audit logging.
- Correct types around retirement RPCs rather than bypassing generated types.
- Validate assigned scorer/owner/master access at both RLS/RPC and route levels.
- Keep offline events queued with stable client IDs; do not claim cross-device conflict resolution until tested.

## 8. Auction architecture

Player Auction remains an approved core feature. Player Trade does not exist in the target architecture.

`sell_auction_player` remains the transaction boundary for a sale. It must atomically validate auction state, lock/check purse, reject overspend, mark the player sold, update team spending, assign the player to the team/squad, and write history. Public clients subscribe only to safe auction/session/player/history data.

Phase 1 reviews auction RLS and regression coverage but does not redesign the auction UI or introduce new auction features.

## 9. Health and observability architecture

Health checks are separated into:

- **Application liveness:** Next.js route responds.
- **Database readiness:** lightweight bounded Supabase query succeeds.
- **Realtime readiness:** bounded authorized probe succeeds.
- **Configuration readiness:** required environment contract is present.
- **Observability readiness:** Sentry/alert channel configuration is reported without exposing secrets.

The public health response may report status, latency, version, and request ID, but never credentials, raw connection strings, or sensitive upstream error bodies. Monitoring runs on a schedule and alerts on persistent failure. Phase 1 will distinguish true production failures from sandbox/DNS restrictions.

## 10. Build and release architecture

The existing GitHub quality workflow is the canonical clean Linux/Node 22 build environment:

```text
npm ci
  -> unit/contract tests
  -> TypeScript
  -> ESLint
  -> production environment contract
  -> Next.js production build
```

Production deployment remains a separate protected workflow after the quality workflow succeeds. Phase 1 does not deploy automatically. A staging/preview build is required for E2E and health verification before any owner-approved production release.

## 11. Database change policy

Phase 1 prefers zero database migrations. If an RLS/RPC defect cannot be fixed safely in application code:

1. Compare migration history with live schema.
2. Export/verify a recoverable backup.
3. Add an idempotent forward migration; never edit an applied migration.
4. Include a rollback or compensating migration.
5. Regenerate database types.
6. Run role/RLS integration tests on staging.
7. Obtain owner approval before production application.

No table deletion, rename, data reset, or destructive production test is allowed.

## 12. Phase 1 exit architecture

Phase 1 is complete only when:

- Public player contact information is absent from public queries/rendering.
- Role and RLS matrix is documented and verified on staging.
- Unit tests, typecheck, and ESLint pass with no errors.
- Production build succeeds in the canonical clean environment.
- Database and realtime health are verified or an external infrastructure blocker is documented with evidence.
- Critical scoring, auction, authentication, and public visibility regression tests pass.
- No production data is changed by test setup.
- Owner reviews the stabilization report before redesign or Android work begins.
