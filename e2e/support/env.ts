import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { assertStagingSupabaseUrl, productionProjectRef, stagingProjectRef } from "../../lib/staging-environment";

for (const filename of [".env.local", ".env"]) {
  const target = path.resolve(process.cwd(), filename);
  if (!existsSync(target)) continue;
  for (const line of readFileSync(target, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([^#=\s]+)=(.*)$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
  }
}

export const fullE2EEnabled = () => process.env.E2E_RUN_FULL === "true";

export function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required when E2E_RUN_FULL=true`);
  return value;
}

export function assertDedicatedStagingProject() {
  if (requiredEnv("E2E_STAGING_PROJECT_REF") !== stagingProjectRef
      || requiredEnv("PRODUCTION_SUPABASE_PROJECT_REF") !== productionProjectRef) {
    throw new Error("E2E requires the known staging and production project references.");
  }
  assertStagingSupabaseUrl(requiredEnv("NEXT_PUBLIC_SUPABASE_URL"), productionProjectRef);
  if (process.env.NEXT_PUBLIC_SITE_URL && process.env.E2E_BASE_URL === process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error("E2E_BASE_URL matches NEXT_PUBLIC_SITE_URL; use a Vercel Preview or local application URL.");
  }
}
