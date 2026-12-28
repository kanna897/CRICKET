export const stagingProjectRef = "luegwifsmzbnhytxdffr";
export const productionProjectRef = "tmocgrropcvfapmzwkbd";
export const stagingSupabaseUrl = `https://${stagingProjectRef}.supabase.co`;
export const mockImageUrl = "/icons/icon-512.png?staging-upload=1";

export function assertStagingSupabaseUrl(value: string | undefined, excludedRef = productionProjectRef) {
  if (excludedRef === stagingProjectRef || ![stagingSupabaseUrl, `${stagingSupabaseUrl}/`].includes(value ?? "")) {
    throw new Error("Expected the dedicated CrickPulse staging Supabase origin and a distinct production project.");
  }
}

export function isStagingMediaMockEnabled() {
  if (process.env.VERCEL_GIT_COMMIT_REF !== "staging" && process.env.CRICKPULSE_STAGING !== "1") return false;
  if (process.env.VERCEL_ENV === "production" || process.env.CRICKPULSE_STAGING !== "1") {
    throw new Error("Staging mode requires explicit configuration outside Vercel Production.");
  }
  assertStagingSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  return true;
}

export function assertStagingBuildEnvironment() {
  if (!isStagingMediaMockEnabled()) return;
  const forbidden = Object.keys(process.env).filter((key) => process.env[key] && (
    key.startsWith("CLOUDINARY_") || key.startsWith("NEXT_PUBLIC_CLOUDINARY_")
    || ["SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_DB_URL", "PRODUCTION_URL",
      "MONITOR_ALERT_WEBHOOK", "MONITOR_ALERT_TOKEN", "SENTRY_DSN", "NEXT_PUBLIC_SENTRY_DSN",
      "SENTRY_AUTH_TOKEN", "TURNSTILE_SECRET_KEY", "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
      "TURNSTILE_EXPECTED_HOSTNAME"].includes(key)
  ));
  if (forbidden.length) throw new Error(`Remove inherited staging variables: ${forbidden.join(", ")}`);
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) throw new Error("The staging Supabase anon key is required.");
}
