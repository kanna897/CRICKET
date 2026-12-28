import { mkdirSync } from "node:fs";
import path from "node:path";
import type { FullConfig } from "@playwright/test";
import { assertDedicatedStagingProject, fullE2EEnabled } from "./support/env";
import { seedE2E } from "./support/seed";
import { writeState } from "./support/state";
import { stagingProjectRef } from "../lib/staging-environment";

export default async function globalSetup(config: FullConfig) {
  if (!fullE2EEnabled()) return;
  assertDedicatedStagingProject();
  const baseURL = config.projects[0]?.use.baseURL;
  if (!baseURL) throw new Error("A staging application URL is required for full E2E.");
  const probe = await fetch(new URL("/icons/icon-512.png", baseURL), {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });
  if (!probe.ok || probe.headers.get("X-CrickPulse-Staging") !== stagingProjectRef) {
    throw new Error("The E2E application did not identify itself as the dedicated staging build.");
  }
  mkdirSync(path.resolve(process.cwd(), "tmp"), { recursive: true });
  writeState(await seedE2E());
}
