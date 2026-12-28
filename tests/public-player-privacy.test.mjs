import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("anonymous player grants exclude private contact columns", () => {
  const migration = read("supabase/migrations/20261220194500_protect_public_player_contact.sql");

  assert.match(migration, /revoke select on table public\.players from anon/i);
  assert.match(migration, /grant select\s*\([\s\S]*?\) on table public\.players to anon/i);
  assert.doesNotMatch(
    migration.match(/grant select\s*\(([\s\S]*?)\) on table public\.players to anon/i)?.[1] ?? "",
    /phone_number|contact_number/i,
  );
  assert.match(migration, /revoke select \(phone_number, contact_number\).*from anon/i);
});

test("public player pages request only public-safe player fields", () => {
  const publicProfile = read("app/[locale]/(public)/players/[id]/page.tsx");
  const publicMetadata = read("app/[locale]/(public)/players/[id]/layout.tsx");
  const publicTeam = read("app/[locale]/(public)/teams/[id]/page.tsx");
  const publicTeamSheet = read("app/[locale]/(public)/match/[id]/teamsheet/teamsheet-client.tsx");

  for (const source of [publicProfile, publicMetadata, publicTeam, publicTeamSheet]) {
    assert.doesNotMatch(source, /phone_number|contact_number/);
    assert.doesNotMatch(source, /from\(["']players["']\)\.select\(["']\*["']\)/);
  }
});

test("public player metadata never serializes contact fields", () => {
  const metadata = read("app/[locale]/(public)/players/[id]/layout.tsx");
  assert.doesNotMatch(metadata, /phone|contact/i);
});

test("public auction loads an explicit projection without private contact or registration fields", () => {
  const source = read("components/live-auction-dashboard.tsx");
  const fields = source.match(/const PUBLIC_AUCTION_PLAYER_FIELDS = "([^"]+)"/)?.[1];
  assert.ok(fields);
  assert.doesNotMatch(fields, /\*|contact_number|registration_id/);
  assert.match(source, /admin\s*\? playerQuery\.select\(ADMIN_AUCTION_PLAYER_FIELDS\)\s*:\s*playerQuery\.select\(PUBLIC_AUCTION_PLAYER_FIELDS\)/);
});
