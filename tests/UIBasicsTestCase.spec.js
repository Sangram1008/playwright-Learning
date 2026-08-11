const { test, expect } = require("@playwright/test");
const { assert } = require("node:console");

test("Browser Context Playwright test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://google.com");
  await page.title();
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("Page Playwright test", async ({ page }) => {
  const UserNameCred = "rahulshettyacademy";
  const userName = page.locator("#username");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  console.log(await page.title());

  await userName.type("rahulshetty");
  await page.locator("[type='password']").type("learning");
  await page.locator("#signInBtn").click();
  const getErrorText = await page.locator("[style*='block']").textContent();
  await expect(page.locator("[style*='block']")).toContainText(
    "Incorrect username/password.",
  );
});

test("Enter Correct Details and navigate to the dashboard", async ({
  page,
}) => {
  const UserNameCred = "rahulshettyacademy";
  const passwordCred = "Learning@830$3mK2";

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const password = page.locator("[type='password']");
  const cardDetails = page.locator(".card-title a");

  await userName.fill(UserNameCred);
  await password.fill(passwordCred);

  await page.locator("#signInBtn").click();

  //First Title
  const getIphoneText = await cardDetails.nth(0).textContent();
  await expect(getText).toContainText("iphone X");

  // All Title
  const getAllCardTitle = await cardDetails.allTextContents();
  console.log("getAllCardTitle ", getAllCardTitle);
});
