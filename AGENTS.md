<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# CrickPulse project instructions

- Treat `docs/BRD.md` as the approved product requirements baseline.
- Player Trade is out of scope. Work only on the Player Auction requirements described in the BRD.
- Preserve the existing Next.js application, Supabase backend, production data, authentication, authorization, cricket calculations, routes, and working business logic.
- Inspect and document existing behavior before modifying it. Reuse verified components and services instead of creating duplicate systems.
- The audit, architecture, and Phase 1 plan are owner-approved. The current authorized phase is Phase 1 Baseline Stabilization (BS-0 through BS-9). Fix verified baseline, privacy, quality, authorization, RLS, health, scoring, and auction issues sequentially. Do not redesign UI, create an Android project, add Player Trade, apply a production database migration, change a major dependency, deploy, or change production configuration without the additional owner approval required by `docs/IMPLEMENTATION_PLAN.md`.
- Never run destructive database operations or expose secrets. Use staging and rollback plans for later approved high-risk work.
- Use the owner-supplied CrickPulse logo pack as the branding source. Do not generate or substitute a different logo.
- Keep active LIVE indicators red. Maintain English and Tamil support and preserve existing Sinhala support.
- After implementation is approved, work phase by phase and report files changed, database/API impact, tests executed, actual results, known issues, and remaining work.
