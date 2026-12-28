# Phase 1 database impact

The candidate migration `20261220194500_protect_public_player_contact.sql` narrows anonymous SELECT privileges on `public.players` to an explicit cricket-data allowlist. It does not alter a schema, row, or existing authenticated manager grant. It has not been applied.

Before production approval, run staging checks for effective privileges including inherited grants. Confirm that anonymous reads of the public fields, nested public scorecard relationships and public player counts continue to work. Confirm that contact reads are denied for anonymous users and that authorized organizer and master-admin workflows still work.

The candidate migration covers anonymous `players` contact reads only. The completed privacy boundary also needs a staging-tested ownership-scoped access path for authenticated contact reads, an auction contact data boundary that preserves Realtime, and a review of public card images containing contact details. Do not treat the current migration as the full privacy release.

Capture the existing grants before applying a candidate on staging. Prepare a targeted compensating change that restores any required safe columns if a regression is found. Restoring a broad SELECT grant would reopen contact access and should be handled as a separate owner decision. The grant migration requires no row restoration.
