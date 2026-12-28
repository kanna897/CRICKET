import { createReadStream } from "node:fs";
import { expect, test } from "./fixtures";
import { mockImageUrl } from "../lib/staging-environment";

test("authenticated staging uploads return a local mock image", async ({ adminPage }) => {
  const response = await adminPage.request.post("/api/media", {
    multipart: {
      kind: "team-logos",
      file: createReadStream("public/icons/icon-512.png"),
    },
  });
  expect(response.ok()).toBe(true);
  const uploaded = await response.json();
  expect(uploaded.url).toBe(mockImageUrl);
  expect(uploaded.publicId).toMatch(/^mock\//);
  expect((await adminPage.request.get(uploaded.url)).ok()).toBe(true);
});
