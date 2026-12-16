import { test, expect } from "@playwright/test";

const tasks = (page) => page.locator("li .text");
const row = (page, name) => page.getByRole("listitem").filter({ hasText: name });
const input = (page) => page.getByPlaceholder("Enter a Task...");
const add = (page) => page.getByRole("button", { name: "Add" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads with the default tasks", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "To-do-List" })).toBeVisible();
  await expect(tasks(page)).toHaveText(["Eat breakfast", "take shower"]);
});

test("adds a task and clears the input", async ({ page }) => {
  await input(page).fill("Walk the dog");
  await add(page).click();
  await expect(tasks(page)).toHaveText(["Eat breakfast", "take shower", "Walk the dog"]);
  await expect(input(page)).toHaveValue("");
});

test("ignores a blank task", async ({ page }) => {
  await input(page).fill("   ");
  await add(page).click();
  await expect(tasks(page)).toHaveCount(2);
});

test("deletes a task", async ({ page }) => {
  await row(page, "Eat breakfast").getByRole("button", { name: "Delete" }).click();
  await expect(tasks(page)).toHaveText(["take shower"]);
});

test("moves tasks up and down", async ({ page }) => {
  await row(page, "take shower").getByRole("button", { name: "⬆️" }).click();
  await expect(tasks(page)).toHaveText(["take shower", "Eat breakfast"]);
  await row(page, "take shower").getByRole("button", { name: "⬇️" }).click();
  await expect(tasks(page)).toHaveText(["Eat breakfast", "take shower"]);
});

test("clears all tasks", async ({ page }) => {
  await page.getByRole("button", { name: "Clear all" }).click({ timeout: 5000 });
  await expect(tasks(page)).toHaveCount(0);
});
