# CrickPulse 2.0 Existing System Audit

**Audit date:** 2026-12-20  
**Repository:** `C:\Users\Mr.Cherry\Desktop\CRICKET LIVE SCORING\crickpulse`  
**Git remote:** `https://github.com/kanna897/CRICKET.git`  
**Audited commit:** `9d94e2680b556322183e84dc477f1e785145212f`  
**Production:** `https://cricket-zeta-jade.vercel.app`  
**Phase:** Audit and planning only; no feature implementation was authorized or performed.

## 1. Executive summary

CrickPulse is an established, feature-rich Next.js/Supabase cricket tournament application rather than a prototype. Its strongest implemented areas are tournament administration, ball-by-ball scoring, public scorecards, player registration, tournament statistics, poster generation, and a transaction-backed realtime player auction. The repository contains 53 database migrations, 29 generated public tables, 20 generated RPC definitions, 92 files under `app`, 35 top-level components, unit/contract tests, and authenticated Playwright workflows.

The current system is a credible base for CrickPulse 2.0, but it is not ready for a broad redesign or Android release without stabilization. Fresh verification found two failing unit tests, six ESLint errors, ten warnings, a production build that ended in a Turbopack process panic, a public player-profile phone-number exposure, overlapping legacy/current role models, large client components, and no dedicated LED scoreboard or Android application. The older `FINAL_PROJECT_AUDIT.md` claim of 95/100 production readiness is therefore stale.

The approved direction remains: stabilize the current product, establish the shared design system, redesign the website in controlled screen groups, add a dedicated scoreboard, and only then build the Android client against the same Supabase backend. Player Trade is excluded; Player Auction is the only auction-related product scope.

## 2. Status legend

- **Working:** Present with code and supporting verification.
- **Needs improvement:** Functional foundation exists, but quality, UX, security, or coverage is insufficient for the BRD.
- **Partial:** Some required behavior exists, but the BRD workflow is incomplete.
- **Missing:** No implementation was found.
- **Broken:** A current quality gate or behavior demonstrably fails.
- **Owner approval:** High-risk or product decision required before implementation.

## 3. Technology stack

| Area | Current technology | Assessment |
|---|---|---|
| Web framework | Next.js 16.2.12 App Router/Turbopack | Current architecture; project rules require reading bundled Next.js docs before code changes |
| UI | React 19.2.4, TypeScript 5, Tailwind CSS 4 | Strong base; styling is fragmented and needs a formal design system |
| Localization | next-intl 4.13.2 | English, Tamil, and Sinhala locale routing exists |
| Backend | Supabase PostgreSQL, Auth, RLS, Realtime | Shared source of truth is already established |
| Media | Cloudinary signed server uploads | Validation, CAPTCHA, rate limiting, and audit helpers exist |
| Monitoring | Sentry, structured logging, request IDs, health API | Present, but production Sentry was disabled during the observed health check |
| PWA/offline | Manifest, service worker, IndexedDB scoring queue | Useful foundation; multi-device conflict safety is not proven |
| Testing | Node test runner and Playwright | Meaningful coverage exists, but current unit suite is not green |
| Deployment | Vercel project `crickpulse`, region `sin1` | Live deployment commit matched the audited local commit |

## 4. Application architecture

The application uses a localized App Router tree under `app/[locale]`, separating public pages, authentication pages, and admin pages. Shared visual and domain components live under `components`; scoring logic is partly modularized under `features/scoring`; auction types and UI helpers live under `features/auction`; domain calculations and Supabase clients live under `lib`; database schema evolution is kept in `supabase/migrations`.

The browser client talks directly to Supabase where RLS permits it. Sensitive account and media operations use Next.js API routes with server-side credentials. Atomic delivery recording, undo, tournament deletion, match deletion, auction sale, auction reopen, and related critical operations are implemented as PostgreSQL RPCs.

Architectural concerns:

- `features/scoring/use-live-scoring-page.tsx` is 1,199 lines and combines data loading, match rules, offline queuing, voice tools, handover, interruption controls, and rendering.
- `components/live-auction-dashboard.tsx` is 579 lines.
- Several pages and poster components exceed 300 lines.
- The role model is split between `master_admin`/`organizer` application roles and legacy `super_admin`/`tournament_admin`/`scorer`/`viewer` RBAC roles.
- Public and admin presentation layers contain numerous one-off styles in a very large global stylesheet.

## 5. Existing route and screen inventory

### Public screens

- Localized home page.
- Fixtures and live/upcoming/completed match discovery.
- Public match centre.
- Full scorecard.
- Match analytics.
- Public team sheet.
- Tournament listing and tournament detail.
- Teams listing and team detail.
- Player profile.
- Points table.
- Tournament statistics and rankings.
- Player/team comparison and discovery.
- Hall of fame.
- Public player registration and registration status.
- Public auction.
- Offline fallback page.

### Authentication screens

- Organizer/admin login.
- Organizer registration.
- Auth callback.
- Mandatory/change-password workflow.

### Organizer/master-admin screens

- Dashboard.
- Tournament list, hidden tournaments, create, edit/manage.
- Team list, create, manage.
- Player list, create, detail, CSV import.
- Player-registration review.
- Match list, create, team sheet, live scoring, scorecard, analytics.
- Points, rankings, and statistics.
- Auction dashboard.
- Bracket/playoff tools.
- Clubs and seasons.
- Hall of fame and comparison.
- Historical score import.
- Organizer management.
- Settings.

### API routes

- Account password operations.
- Organizer administration.
- Auction-card generation/upload.
- Tournament export.
- Health/monitoring.
- Match finalization.
- Authorized and public-registration media upload.
- Poster image proxy.

### Missing BRD screens

- Dedicated `/scoreboard/[matchId]` ground TV/LED display.
- Dedicated announcement listing and announcement administration.
- A complete public all-players listing.
- Notification preference/favourite team/favourite player screens.
- Help, privacy, terms, and app-about product pages.
- Android screens and native project.

## 6. Database architecture

Generated types declare 29 public tables:

`auction_history`, `auction_players`, `auction_sessions`, `auction_team_purses`, `audit_logs`, `awards`, `ball_by_ball`, `batting_scorecard`, `bowling_scorecard`, `card_templates`, `club_seasons`, `clubs`, `innings`, `match_events`, `match_squads`, `matches`, `player_registrations`, `player_stats`, `players`, `playing_xi`, `points_table`, `profiles`, `push_subscriptions`, `scoring_audit_log`, `teams`, `tournament_card_templates`, `tournament_teams`, `tournaments`, and `user_roles`.

Important RPCs include atomic scoring delivery/undo, auction sale/state changes, fixed and bulk auction player creation, tournament hide/unhide, guarded permanent match/tournament deletion, registration lookup limiting, and generated-fixture cleanup.

Assessment: the database is broad and reusable. No duplicate CrickPulse 2.0 database should be created. Before later schema work, migration history must be reconciled against the actual production schema because both original and “fixed” hardening migrations remain in source and several later migrations contain production-data corrections.

## 7. Supabase integration

**Working / needs improvement**

- Typed browser and server clients use `@supabase/ssr`.
- Realtime covers matches, innings, ball-by-ball scoring, and auction tables.
- RLS policies and server authorization are present.
- Service-role usage is confined to server routes/functions in the inspected code.
- Monitoring wrappers exist for database and realtime operations.
- The production health endpoint returned `degraded` during audit: database and realtime probes were unavailable and Sentry was disabled. This must be rechecked outside the constrained audit environment before release decisions.

## 8. Authentication and roles

**Partial / needs consolidation**

- Public read access and authenticated organizer/admin access exist.
- Master-admin and organizer application roles are active.
- Legacy tournament-scoped scorer/viewer roles and RLS policies exist.
- Match records include `assigned_scorer_id` and `scoring_locked`.
- The live scorer checks assigned scorer/master-admin access.

Risk: two role vocabularies coexist. The audit did not find a single authoritative role matrix covering every route, RPC, and table. Consolidation must preserve existing permissions without silently elevating organizers.

## 9. Tournament functionality

**Working / needs redesign**

- Create, edit, hide/unhide, guarded delete, logo/banner, dates, venue, overs, teams, fixtures, round robin, points/NRR, playoffs, statistics, rankings, hall of fame, and readiness checks exist.
- Standalone matches and generated fixture cleanup are supported.
- Hidden-tournament visibility has extensive contract tests.

Missing/improvement areas: announcement management, comprehensive reports, consistent design system, and verified end-to-end ownership coverage.

## 10. Live scoring and ball-by-ball

**Working / high-value / needs stabilization**

- Runs, extras, wickets, legal-ball counting, strike changes, innings transitions, revised targets, retirement, player-of-match calculation, and undo are implemented.
- `record_scoring_delivery` and `undo_last_scoring_delivery` RPCs provide the atomic foundation.
- A deterministic 10,000-delivery stress test passes.
- Offline queue, scorer handover, voice scoring/commentary, match interruption controls, and advanced analytics are present.

Risks:

- The scorer component is too large for safe redesign.
- Offline conflict resolution across multiple scoring devices is not proven.
- `record_batter_retirement` currently uses `any` casts and is one cause of lint failure.
- Full authenticated concurrency/E2E validation has not been demonstrated during this audit.

## 11. Commentary

**Working but current test gate is broken**

Ball-by-ball, boundary, wicket, chase equation, milestone, and partnership commentary generators exist. Realtime commentary display exists. Two commentary tests currently fail because implementation wording/casing diverges from the asserted broadcast format:

- Chase equation expected “Need 12 off 8” but implementation emits “Need 12 from 8 balls.”
- Milestone expected title case but implementation emits uppercase.

The mismatch may be a test-contract decision rather than a cricket logic failure, but it must be explicitly resolved.

## 12. Wagon Wheel and analytics

**Partial / working for newly tracked shots**

- The scorer records one of six named shot zones in commentary metadata.
- Match analytics renders a stadium wagon wheel and run/over analysis.
- Existing historical balls without zone metadata cannot populate the wheel.

The six-zone model is useful but is less precise than a full coordinate-based wagon wheel. Orientation, left/right-handed batter handling, and historical-data expectations require product approval.

## 13. Player Auction

**Working and strategically differentiating; needs hardening and redesign**

- Auction sessions, players, team purses, history, live/sold/unsold/reopen state, realtime updates, bulk/fixed player card ingestion, OCR, public auction, top-picks poster, and automatic squad assignment exist.
- Sale is handled by a database RPC that locks/checks the purse, prevents overspending, updates the player, updates spending, assigns the squad/team, and writes history.
- Public auction reads and organizer ownership policies exist.

Required later validation: simultaneous bid/sale attempts, reconnect behavior, large-auction performance, rollback on partial media/OCR failures, and privacy of registration/contact data.

**Player Trade is out of scope and must not be added.**

## 14. Auction budget configuration

**Working**

Tournament/team purse records include initial purse and total spent with database constraints. Selling rejects a bid above the remaining purse. The BRD’s auction-only Option C direction can reuse this implementation.

## 15. Public live score

**Working / needs redesign**

The home page, fixtures, public match centre, scorecard, commentary, analytics, team sheets, and alerts use shared match data and realtime subscriptions. Public pages are localized and hidden-tournament visibility is guarded.

## 16. LED/TV scoreboard

**Missing**

No dedicated scoreboard/display route was found. Existing “scoreboard” CSS names refer to points-table presentation, not the required ground display. This is a new web module that should consume the existing public match/realtime data rather than create a second scoring input.

## 17. Responsive UI condition

**Implemented but needs complete redesign and systematic validation**

- Mobile cards, mobile scorer controls, a public mobile navigation, responsive tables, and multiple breakpoints exist.
- Several dense tables and large components have custom one-off mobile rules.
- The supplied reference designs have not been implemented as a shared component/token system.
- No completed evidence covers every BRD width from 320px through 4K.

## 18. Branding assets

**Approved external pack; not yet integrated**

The supplied logo pack contains verified master, website, Android, favicon, social, poster, and LED variants with correct stated dimensions and transparency. It is raster-only, not native vector. The square icon is a derived brand mark and should be recorded as owner-approved before store publication. Audit did not copy these assets into production paths.

## 19. Theme and localization

**Working foundation / needs redesign**

- Light, dark, and system themes are implemented and persisted.
- English, Tamil, and Sinhala dictionaries have the same top-level namespace count and substantial content.
- Public and admin surfaces do not yet consistently match the approved navy/electric-blue system.
- Current active navigation frequently uses green, conflicting with the new approved blue navigation rule.
- Translation completeness requires native-speaker review; many component strings remain hardcoded English.

## 20. Security findings

### Critical/high priority

1. **Public phone-number exposure:** `components/modern-player-profile.tsx` renders `player.phone_number` in the public player profile. This conflicts with the BRD and must be removed or authorization-gated before broader launch.
2. **Role-model ambiguity:** application and legacy RBAC models coexist and need a verified route/table/RPC permission matrix.
3. **Production health:** observed database/realtime health was degraded and requires external verification.

### Positive controls already present

- Security headers include CSP, HSTS, frame denial, content-type protection, referrer policy, and permissions policy.
- Cloudinary upload code validates media, applies a permission matrix, supports Turnstile, rate limiting, signature expiry, and audit logging.
- Private registration status lookup is rate limited.
- Guarded deletion RPCs and audit logs exist.
- Logger redaction covers common secret/token fields.

### Follow-up validation

- Verify RLS against the live schema, not migration text alone.
- Confirm all service-role API routes perform master-admin authorization before privileged actions.
- Pen-test object identifiers on public and admin routes.
- Verify CSP compatibility after redesign and Android deep-link work.

## 21. Performance and maintainability findings

- Large client components increase regression risk and bundle/hydration cost.
- Several remote images use `unoptimized`, sometimes intentionally for canvas export, but this needs an explicit media strategy.
- Public lists and global player fetching need query/pagination review at real tournament scale.
- Realtime subscription cleanup helpers exist, but multi-match load and reconnect behavior require stress testing.
- The package lacks `"type": "module"`, causing repeated Node test reparsing warnings.
- A full production build did not complete in the audit environment because Turbopack failed while creating a loader process.

## 22. Fresh quality-gate results

| Check | Result | Notes |
|---|---|---|
| `npm run typecheck` | Pass | No TypeScript compiler errors |
| `npm test` | Fail | 134 passed, 2 commentary tests failed |
| `npm run lint` | Fail | 6 errors and 10 warnings |
| `npm run build` | Inconclusive/fail | Turbopack internal process panic; must reproduce outside sandbox |
| E2E | Not run | Requires configured test database/auth state; no production mutation was authorized |

Lint errors include render-time `Date.now`, synchronous state resets in effects, and explicit `any` in scoring retirement. Warnings include hook dependency and unused-variable findings.

## 23. Feature classification matrix

| Feature | Classification |
|---|---|
| Tournament/team/player administration | Working; needs redesign and ownership E2E |
| Public player registration | Working; needs privacy and translation review |
| Player cards/posters | Working; needs branding integration and Safari/export QA |
| Match creation/team sheets/toss | Working; needs end-to-end QA |
| Atomic live scoring/undo | Working; needs concurrency and regression QA |
| Offline scoring | Partial; conflict recovery not proven |
| Commentary | Working but two tests broken |
| Wagon Wheel | Partial six-zone implementation |
| Tournament points/NRR/statistics | Working with unit coverage |
| Public live match/scorecard | Working; needs redesign |
| Player Auction and purse | Working; needs concurrency and UX QA |
| Player Trade | Excluded by owner |
| Dedicated announcements | Missing |
| Ground TV/LED scoreboard | Missing |
| Push subscriptions | Database foundation exists; complete notification delivery is partial |
| Full multilingual coverage | Partial |
| Shared approved design system | Missing |
| Android application | Missing |
| Play Store release assets/process | Logo assets exist; application/release pipeline missing |

## 24. Website redesign plan

No redesign should begin before baseline approval and stabilization. Recommended screen-group order:

1. Shared tokens, typography, logo usage, cards, controls, tables, dialogs, navigation, status system, and accessibility primitives.
2. Public home, fixtures, match centre, and scorecard.
3. Tournament, points, statistics, teams, and players.
4. Public player registration and public auction.
5. Organizer shell/dashboard and CRUD workflows.
6. Live scorer and auction administration after regression harnesses are green.
7. Master-admin surfaces and remaining states.

Each group should be compared against approved screenshots at mobile, tablet, desktop, and dark/light modes before moving on.

## 25. Branding implementation plan

- Import the approved pack into a versioned `public/brand` structure only after owner approval.
- Use compact variants for headers and full/tagline variants for footer/promotional surfaces.
- Use the derived square mark for app/favicons only after final icon approval is recorded.
- Preserve logo proportions and never recreate the wordmark with text.
- Keep tournament/team branding independently configurable.

## 26. Dark/light theme architecture

Retain the current `ThemeProvider` contract and replace fragmented colors with semantic CSS variables based on the approved tokens. Components should consume semantic roles such as background, surface, elevated surface, border, primary, live, success, warning, and text rather than raw colors. Dark remains the product default only after confirming whether the existing stored/system default migration should change.

## 27. Recommended Android framework

**Recommendation: Expo/React Native**, subject to the architecture phase.

Reasoning: the BRD explicitly requires a genuine mobile experience, secure token storage, camera/gallery, push notifications, deep links, native sharing, connectivity handling, and strong scorer ergonomics. Capacitor would maximize UI reuse but risks carrying the current dense web components and CSS debt into the app. Expo/React Native should share TypeScript domain types, validation, cricket calculations where platform-neutral, Supabase contracts, and API schemas—not duplicate the backend.

## 28. Android/web integration architecture

- One Supabase project/source of truth.
- Existing atomic RPCs for scoring and auction transactions.
- Shared generated database types and platform-neutral domain packages where practical.
- Separate web and mobile presentation/navigation layers.
- Server API/Edge Functions for privileged media, account, notification, and administrative work.
- Realtime subscriptions with explicit lifecycle, deduplication, reconnect, and fallback refresh.
- FCM delivery for Android notifications, triggered through trusted server-side workflows.

## 29. Database/API impact assessment

Website redesign should initially require no schema change. The scoreboard can reuse public match data and realtime. Android public screens can reuse public/RLS queries. Likely later additions include notification preferences, favourites, announcement entities, device-token lifecycle, and possibly stronger scoring idempotency/device-session metadata. Every addition requires a migration, live-schema comparison, rollback plan, RLS policy, generated-type refresh, and regression tests.

## 30. Testing strategy

- Make typecheck, lint, unit tests, and production build mandatory quality gates.
- Add unit/property tests for every scoring rule changed.
- Add database integration tests for scoring/undo and simultaneous auction sale attempts.
- Run role/RLS tests for public, organizer, scorer, and master-admin access.
- Add screenshot/visual regression for approved screen groups in both themes.
- Test 320, 360, 390, 414, 768, 1024, 1440, and TV/4K representative widths.
- Add realtime disconnect/reconnect, duplicate-event, stale-data, and multi-match tests.
- Run Android device/emulator tests for authentication, deep links, background notifications, camera/gallery, download/share, and low-connectivity behavior.
- Use staging data; never use destructive production test setup.

## 31. Estimated implementation complexity

| Workstream | Complexity |
|---|---|
| Baseline stabilization/security | Medium–high |
| Shared design system | Medium |
| Full website redesign | High |
| Auction hardening/redesign | Medium–high |
| Ground scoreboard | Medium |
| Android public client | High |
| Android organizer/scorer | Very high |
| Push notifications/offline reliability | High |
| Full QA and store readiness | High |

This is a multi-release product program, not a single redesign task. A safe sequence is baseline → design system → public web → admin/scorer/auction web → scoreboard → Android public → Android organizer/scorer → notifications and release hardening.

## 32. Decisions requiring owner review

1. Approve this audit and the priority of identified blockers.
2. **Approved:** the supplied square logo mark is the official app/fav icon for later implementation.
3. Confirm whether public Wagon Wheel should remain six-zone or move to coordinate precision.
4. Confirm the initial Android release scope: public-only first or public plus organizer/scorer.
5. Confirm announcement and notification scope for the first commercial release.
6. Approve a staging Supabase/Vercel environment before database-integrated implementation.

## 33. Recommended next gate

Do not start the redesign yet. First review this report. After owner approval, prepare the detailed architecture/implementation plan and then perform a short baseline-stabilization phase addressing privacy, tests, lint, build reproducibility, role mapping, and production health. Feature implementation remains blocked until explicit approval.
