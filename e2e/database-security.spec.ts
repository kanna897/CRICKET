import { createClient } from "@supabase/supabase-js";
import { expect, test } from "./fixtures";
import { requiredEnv } from "./support/env";

const client = () => createClient(
  requiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
  requiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  { auth: { autoRefreshToken: false, persistSession: false } },
);

test("anonymous clients cannot select player contact columns", async ({ seed }) => {
  const supabase = client();
  const privateResult = await supabase.from("players")
    .select("id,phone_number,contact_number")
    .eq("id", seed.playerIds[0]);
  expect(privateResult.error, "PostgREST must reject the private-column projection").not.toBeNull();
  expect(JSON.stringify(privateResult.data)).not.toContain("770");

  const publicResult = await supabase.from("players")
    .select("id,name,playing_role")
    .eq("id", seed.playerIds[0])
    .single();
  expect(publicResult.error).toBeNull();
  expect(publicResult.data?.id).toBe(seed.playerIds[0]);
  expect(publicResult.data).not.toHaveProperty("phone_number");
  expect(publicResult.data).not.toHaveProperty("contact_number");
});

test("anonymous clients cannot execute auction mutations", async ({ seed }) => {
  const result = await client().rpc("sell_auction_player", {
    p_auction_player_id: seed.auctionPlayerId,
    p_team_id: seed.teamIds[0],
    p_winning_bid: 100,
  });
  expect(result.error).not.toBeNull();
});
