import { expect, test } from "./fixtures";

test("admin login opens the administration dashboard", async ({ adminPage }) => {
  await expect(adminPage.getByText("Master Admin", { exact: true })).toBeVisible();
  await expect(adminPage.getByRole("link", { name: "Organizers" })).toBeVisible();
});

test("organizer can access owned tournament operations without master-admin navigation", async ({ organizerPage, seed }) => {
  await organizerPage.goto(`/en/admin/tournaments/${seed.tournamentId}`);
  await expect(organizerPage.getByText(`E2E Premier ${seed.runId}`)).toBeVisible();
  await expect(organizerPage.getByRole("link", { name: "Organizers" })).toHaveCount(0);
});

test("scorer role is denied general administration access", async ({ scorerPage }) => {
  await expect(scorerPage).toHaveURL(/\/en\/login\?error=unauthorized/);
  await expect(scorerPage.getByRole("alert")).toContainText("administrator role");
});

test("assigned scorer can open only the match scoring workflow", async ({ scorerPage, seed }) => {
  await scorerPage.goto(`/en/admin/matches/score/${seed.matchId}`);
  await expect(scorerPage.getByText("Live scoring", { exact: true })).toBeVisible();

  await scorerPage.goto(`/en/admin/auction?tournament=${seed.tournamentId}`);
  await expect(scorerPage).toHaveURL(/\/en\/login\?error=unauthorized/);
});

test("organizer can manage the owned tournament auction", async ({ organizerPage, seed }) => {
  await organizerPage.goto(`/en/admin/auction?tournament=${seed.tournamentId}`);
  await expect(organizerPage.getByRole("heading", { name: "Live Player Auction" })).toBeVisible();
  await expect(organizerPage.getByText(`E2E Auction Player ${seed.runId}`)).toBeVisible();
});

test("signed-out visitors cannot access any admin route", async ({ page }) => {
  await page.goto("/en/admin/matches");
  await expect(page).toHaveURL(/\/en\/login/);
  await expect(page.getByRole("heading", { name: "Admin sign in" })).toBeVisible();
});
