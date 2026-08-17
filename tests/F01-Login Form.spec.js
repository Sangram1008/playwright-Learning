const { test, expect } = require("@playwright/test");
const { F01_LoginPage } = require("../pageObject/F01-LoginPage");

const { loginTestData } = require("../constants/testData/loginTestData");
const { validationMessages } = require("../constants/validationMessages");

// | TC ID    | Test case                       | Expected result                |
// | -------- | ------------------------------- | ------------------------------ |
// | F01-TC01 | Enter valid email and password  | Login succeeds                 |
// | F01-TC02 | Enter invalid email format      | Email validation displayed     |
// | F01-TC03 | Enter empty email               | Required validation displayed  |
// | F01-TC04 | Enter empty password            | Required validation displayed  |
// | F01-TC05 | Submit with both fields empty   | Required validations displayed |
// | F01-TC06 | Click Reset after entering data | Email and password are cleared |

const loginDetailsValidation = validationMessages.loginFormValidation;

test("F01-TC01 - Enter valid email and password ", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(
    loginTestData.validEmail,
    loginTestData.validPassword,
  );
  await loginPage.loginSuccess(validationMessages.loginFormValidation.loginSuccess);
});

test("F01-TC02 - Enter invalid email format", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(
    loginTestData.invalidEmail,
    loginTestData.validPassword,
  );
  await loginPage.verifyEmailValidation(loginDetailsValidation.emailInvalid);
});

test("F01-TC03 - Enter empty email", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData("", loginTestData.validPassword);
  await loginPage.verifyEmailValidation(loginDetailsValidation.emailRequired);
});

test("F01-TC04 - Enter empty password", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(loginTestData.validEmail, "");
  await loginPage.verifyPasswordValidation(loginDetailsValidation.passwordRequired);
});

test("F01-TC05 - Submit with both fields empty", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData("", "");
  await loginPage.verifyEmailValidation(loginDetailsValidation.emailRequired);
  await loginPage.verifyPasswordValidation(loginDetailsValidation.passwordRequired);
});

test("F01-TC06 - Click Reset after entering data", async ({ page }) => {
  const loginPage = new F01_LoginPage(page);

  await loginPage.open();
  await loginPage.loginData(
    loginTestData.validEmail,
    loginTestData.validPassword,
  );

  await loginPage.loginResetButton();
  await loginPage.getEmailBoxValue("");
  await loginPage.getPasswordBoxValue("");
});