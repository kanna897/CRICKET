import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { expect, test } from "./fixtures";
import { requiredEnv } from "./support/env";

async function signedInClient(): Promise<SupabaseClient> {
  const supabase = createClient(requiredEnv("NEXT_PUBLIC_SUPABASE_URL"), requiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"), {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const signedIn = await supabase.auth.signInWithPassword({
    email: requiredEnv("E2E_ADMIN_EMAIL"),
    password: requiredEnv("E2E_ADMIN_PASSWORD"),
  });
  if (signedIn.error) throw signedIn.error;
  return supabase;
}

async function subscribed(client: SupabaseClient, name: string, playerId: string, onChange: () => void) {
  const channel = client.channel(name).on("postgres_changes", {
    event: "UPDATE", schema: "public", table: "auction_players", filter: `id=eq.${playerId}`,
  }, onChange);
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Realtime subscription timed out: ${name}`)), 10_000);
    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") { clearTimeout(timer); resolve(); }
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") { clearTimeout(timer); reject(new Error(`Realtime ${status}: ${name}`)); }
    });
  });
  return channel;
}

test("concurrent auction sales commit exactly once and survive realtime resubscription", async ({ seed }) => {
  const first = await signedInClient();
  const second = await signedInClient();
  let events = 0;
  const initial = await subscribed(first, `e2e-auction-initial-${seed.runId}`, seed.auctionPlayerId, () => { events += 1; });
  await first.removeChannel(initial);
  const reconnected = await subscribed(first, `e2e-auction-reconnected-${seed.runId}`, seed.auctionPlayerId, () => { events += 1; });

  const calls = await Promise.all([
    first.rpc("sell_auction_player", { p_auction_player_id: seed.auctionPlayerId, p_team_id: seed.teamIds[0], p_winning_bid: 600 }),
    second.rpc("sell_auction_player", { p_auction_player_id: seed.auctionPlayerId, p_team_id: seed.teamIds[1], p_winning_bid: 700 }),
  ]);
  expect(calls.filter((result) => !result.error)).toHaveLength(1);
  expect(calls.filter((result) => result.error)).toHaveLength(1);
  await expect.poll(() => events, { timeout: 10_000 }).toBeGreaterThan(0);

  const player = await first.from("auction_players").select("status,winning_team_id,winning_bid").eq("id", seed.auctionPlayerId).single();
  expect(player.error).toBeNull();
  expect(player.data?.status).toBe("sold");
  expect(seed.teamIds).toContain(player.data?.winning_team_id);

  const history = await first.from("auction_history").select("id").eq("auction_player_id", seed.auctionPlayerId).eq("action", "sold");
  expect(history.error).toBeNull();
  expect(history.data).toHaveLength(1);
  await first.removeChannel(reconnected);
});
