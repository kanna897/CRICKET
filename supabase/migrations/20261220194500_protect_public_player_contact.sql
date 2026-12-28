-- Public cricket profiles must never expose player contact details.
-- RLS controls rows, while these column grants control which fields the anon
-- API role can request. Authenticated manager access remains unchanged and is
-- reviewed separately by the Phase 1 authorization/RLS work package.

revoke select on table public.players from anon;

grant select (
  id,
  name,
  player_name,
  photo_url,
  playing_role,
  role,
  batting_style,
  bowling_style,
  team_id,
  jersey_name,
  jersey_number,
  created_at,
  updated_at,
  deleted_at
) on table public.players to anon;

-- Keep private identity columns unavailable to anonymous PostgREST queries,
-- even if a future broad table grant is introduced earlier in migration order.
revoke select (phone_number, contact_number) on table public.players from anon;
