import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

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
  const url = new URL(requiredEnv("NEXT_PUBLIC_SUPABASE_URL"));
  const projectRef = url.hostname.match(/^([a-z0-9]+)\.supabase\.co$/i)?.[1];
  const allowedRef = requiredEnv("E2E_STAGING_PROJECT_REF");

  if (!projectRef || projectRef !== allowedRef) {
    throw new Error("E2E Supabase URL does not match E2E_STAGING_PROJECT_REF; refusing to seed or mutate data.");
  }
  if (process.env.PRODUCTION_SUPABASE_PROJECT_REF === projectRef) {
    throw new Error("E2E staging project matches PRODUCTION_SUPABASE_PROJECT_REF; refusing to continue.");
  }
  if (process.env.NEXT_PUBLIC_SITE_URL && process.env.E2E_BASE_URL === process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error("E2E_BASE_URL matches NEXT_PUBLIC_SITE_URL; use a Vercel Preview or local application URL.");
  }
}
