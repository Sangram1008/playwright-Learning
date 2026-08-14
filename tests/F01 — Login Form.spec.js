const { test, expect } = require("@playwright/test");

// | TC ID    | Test case                       | Expected result                |
// | -------- | ------------------------------- | ------------------------------ |
// | F01-TC01 | Enter valid email and password  | Login succeeds                 |
// | F01-TC02 | Enter invalid email format      | Email validation displayed     |
// | F01-TC03 | Enter empty email               | Required validation displayed  |
// | F01-TC04 | Enter empty password            | Required validation displayed  |
// | F01-TC05 | Submit with both fields empty   | Required validations displayed |
// | F01-TC06 | Click Reset after entering data | Email and password are cleared |

test("F01-TC01 - Enter valid email and password ", async ({ page }) => {
  const validEmail = "san@gmail.com";
  const validPassword = "san";
  const url = "https://qaplayground.com/practice/forms";

  await page.goto(url);

  await page.locator("input#login-email").type(validEmail);
  await page.locator("input#login-password").type(validPassword);
  await page.locator("#loginSubmitBtn").click();

  const successMessage = page.locator("#loginResult");
  await expect(successMessage).toContainText("Login successful!");
});

test("F01-TC02 - Enter invalid email format", async ({ page }) => {
  await page.goto("https://qaplayground.com/practice/forms");

  await page.locator("input#login-email").type("san");
  await page.locator("input#login-password").type("san");

  await page.locator("#loginSubmitBtn").click();

  const emailValidation = page.locator("#loginEmailError");
  await expect(emailValidation).toContainText("Enter a valid email address.");
});

test("F01-TC03 - Enter empty email", async ({ page }) => {
  await page.goto("https://qaplayground.com/practice/forms");

  await page.locator("input#login-password").type("san");
  await page.locator("#loginSubmitBtn").click();

  const emailValidation = page.locator("#loginEmailError");
  await expect(emailValidation).toContainText("Email is required.");
});

test("F01-TC04 - Enter empty password", async ({ page }) => {
  await page.goto("https://qaplayground.com/practice/forms");

  await page.locator("input#login-email").fill("san@gmail.com");
  await page.locator("#loginSubmitBtn").click();

  const passwordValidation = page.locator("#loginPasswordError");
  await expect(passwordValidation).toContainText("Password is required.");
});

test("F01-TC05 - Submit with both fields empty", async ({ page }) => {
  await page.goto("https://qaplayground.com/practice/forms");

  await page.locator("#loginSubmitBtn").click();
  const emailValidation = await page.locator("#loginEmailError");
  const passwordValidation = await page.locator("#loginPasswordError");

  await expect(emailValidation).toContainText("Email is required.");
  await expect(passwordValidation).toContainText("Password is required.");
});

test("F01-TC06 - Click Reset after entering data", async ({ page }) => {
  await page.goto("https://qaplayground.com/practice/forms");

  await page.locator("input#login-email").type("san@gmail.com");
  await page.locator("input#login-password").type("san");

  await page.locator("#loginResetBtn").click();

  await expect(page.locator("input#login-email")).toHaveValue("");
  await expect(page.locator("input#login-password")).toHaveValue("");
});
