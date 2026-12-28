import assert from "node:assert/strict";
import test from "node:test";
import {
  assertStagingBuildEnvironment,
  assertStagingSupabaseUrl,
  productionProjectRef,
  stagingProjectRef,
  stagingSupabaseUrl,
  isStagingMediaMockEnabled,
} from "../lib/staging-environment.ts";

test("staging allow-list rejects production and ambiguous project URLs", () => {
  assert.notEqual(stagingProjectRef, productionProjectRef);
  assert.doesNotThrow(() => assertStagingSupabaseUrl(stagingSupabaseUrl));
  assert.throws(() => assertStagingSupabaseUrl(`https://${productionProjectRef}.supabase.co`));
  assert.throws(() => assertStagingSupabaseUrl(stagingSupabaseUrl, stagingProjectRef));
  assert.throws(() => assertStagingSupabaseUrl(`${stagingSupabaseUrl}/rest/v1`));
});

test("only the dedicated staging configuration activates mock media", (t) => {
  const original = process.env;
  t.after(() => { process.env = original; });
  process.env = { VERCEL_ENV: "production" };
  assert.equal(isStagingMediaMockEnabled(), false);
  process.env.CRICKPULSE_STAGING = "1";
  assert.throws(isStagingMediaMockEnabled);

  process.env = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "staging" };
  assert.throws(isStagingMediaMockEnabled);
  Object.assign(process.env, {
    CRICKPULSE_STAGING: "1",
    NEXT_PUBLIC_SUPABASE_URL: stagingSupabaseUrl,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "synthetic-test-value",
  });
  assert.equal(isStagingMediaMockEnabled(), true);
  assert.doesNotThrow(assertStagingBuildEnvironment);
  process.env.CLOUDINARY_API_SECRET = "synthetic-inherited-value";
  assert.throws(assertStagingBuildEnvironment, /CLOUDINARY_API_SECRET/);
});
