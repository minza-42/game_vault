import { test, expect } from "@playwright/test";

const API_URL = "**/api/gamevault-minai/games";

test("should display the GameVault homepage", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/GameVault/i);
});

test("should display the games page", async ({ page }) => {
  await page.route(API_URL, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.goto("/games");

  await expect(page.getByRole("heading", { name: "My Games" })).toBeVisible();
});

test("should add a new game successfully", async ({ page }) => {
  await page.route(API_URL, async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          id: "test-game-1",
          title: "E2E Test Game",
          platform: "PC",
          status: "want",
          rating: null,
          coverUrl: "",
          notes: "",
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.goto("/games/add");

  await page.getByLabel("Game Title").fill("E2E Test Game");
  await page.getByLabel("Platform").selectOption("PC");

  await page.getByRole("button", { name: "+ Add Game" }).click();

  await expect(page).toHaveURL(/\/games$/);
});

test("should display an error when the API returns 500", async ({ page }) => {
  await page.route(API_URL, async (route) => {
    await route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ message: "Internal Server Error" }),
    });
  });

  await page.goto("/games");

  await expect(page.getByText("Error: Could not fetch games")).toBeVisible();
});

test("should display an empty library when the API returns no games", async ({
  page,
}) => {
  await page.route(API_URL, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.goto("/games");

  await expect(
    page.getByText("Your library is empty. Add your first game!"),
  ).toBeVisible();
});

test("should display loading while the API response is delayed", async ({
  page,
}) => {
  let releaseResponse!: () => void;

  const responseGate = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });

  await page.route(API_URL, async (route) => {
    await responseGate;

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    });
  });

  await page.goto("/games");

  await expect(page.getByText("Loading games...")).toBeVisible();

  releaseResponse();

  await expect(
    page.getByText("Your library is empty. Add your first game!"),
  ).toBeVisible();
});
