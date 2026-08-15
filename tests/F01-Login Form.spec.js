const { test, expect } = require("@playwright/test");
const { F01_LoginPage } = require("../pageObject/F01-LoginPage");

// | TC ID    | Test case                       | Expected result                |
// | -------- | ------------------------------- | ------------------------------ |
// | F01-TC01 | Enter valid email and password  | Login succeeds                 |
// | F01-TC02 | Enter invalid email format      | Email validation displayed     |
// | F01-TC03 | Enter empty email               | Required validation displayed  |
// | F01-TC04 | Enter empty password            | Required validation displayed  |
// | F01-TC05 | Submit with both fields empty   | Required validations displayed |
// | F01-TC06 | Click Reset after entering data | Email and password are cleared |

const validEmail = "san@gmail.com";
const validPassword = "san";
const loginSuccessMessage = "Login successful!";

const inValidEmail = "san";
const emailValidationMessage = "Enter a valid email address.";

const emailRequiredMessage = "Email is required.";
const passwordRequiredMessage = "Password is required.";

test("F01-TC01 - Enter valid email and password ", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(validEmail, validPassword);
  await loginPage.loginSuccess("Login successful!");
});

test("F01-TC02 - Enter invalid email format", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(inValidEmail, validPassword);
  await loginPage.verifyEmailValidation(emailValidationMessage);
});

test("F01-TC03 - Enter empty email", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData("", validPassword);
  await loginPage.verifyEmailValidation(emailRequiredMessage);
});

test("F01-TC04 - Enter empty password", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(validEmail, "");
  await loginPage.verifyPasswordValidation(passwordRequiredMessage);
});

test("F01-TC05 - Submit with both fields empty", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData("","");
  await loginPage.verifyEmailValidation(emailRequiredMessage)
  await loginPage.verifyPasswordValidation(passwordRequiredMessage);
});

test("F01-TC06 - Click Reset after entering data", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(validEmail,validPassword);

  await loginPage.loginResetButton();
  await loginPage.getEmailBoxValue("");
  await loginPage.getPasswordBoxValue("");
});