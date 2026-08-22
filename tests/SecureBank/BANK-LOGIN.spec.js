// | TC ID          | Test Case                                              | Type     | Expected Result                            |
// | -------------- | ------------------------------------------------------ | -------- | ------------------------------------------ |
// | BANK-LOGIN-001 | Verify login page is displayed                         | Positive | Login page and required fields are visible |
// | BANK-LOGIN-002 | Verify username field and password                     | Positive | User can enter username and passsword      |        |
// | BANK-LOGIN-003 | Login with valid credentials                           | Positive | User successfully logs in                  |
// | BANK-LOGIN-004 | Login with invalid username                            | Negative | Appropriate error message displayed        |
// | BANK-LOGIN-005 | Login with invalid password                            | Negative | Appropriate error message displayed        |
// | BANK-LOGIN-006 | Login with both fields empty                           | Negative | Validation/error displayed                 |
// | BANK-LOGIN-007 | Login with username empty                              | Negative | Username validation displayed              |
// | BANK-LOGIN-008 | Login with password empty                              | Negative | Password validation displayed              |
// | BANK-LOGIN-009 | Verify password is masked                              | UI       | Password field should be type `password`   |
// | BANK-LOGIN-010 | Verify Login button                                    | UI       | Login button is visible/enabled            |
// | BANK-LOGIN-011 | Verify navigation after successful login               | Positive | User reaches dashboard                     |
// | BANK-LOGIN-012 | Verify user cannot access protected page without login | Security | User is redirected to login                |
// | BANK-LOGIN-013 | Verify logout                                          | Positive | User is logged out and returned to login   |
// | BANK-LOGIN-014 | Verify browser refresh after login                     | Positive | Session behavior is correct                |

import { test, expect } from "@playwright/test";
import { secureBankTestData } from "../../testData/secureBank/secureBankLoginTestData";
import { validationMessages } from "../../constants/validationMessages";

const secureBankLoginPath = "https://qaplayground.com/bank/login";
const secureBankValidation = validationMessages.secureBankValidation;

test("BANK-LOGIN-001-Verify login page is displayed", async ({ page }) => {
    await page.goto(secureBankLoginPath);

    const loginPageDetails = page.locator("label.items-center");

    const userNameText = loginPageDetails.nth(0);
    await expect(userNameText).toHaveText(secureBankValidation.username);

    const passwordText = loginPageDetails.nth(1);
    await expect(passwordText).toHaveText(secureBankValidation.password);

    const remberMeCheckbox = page.getByTestId("login-remember-me-checkbox");
    await expect(remberMeCheckbox).toBeVisible();

    const remberMeText = page.locator("#login-remember-me-label");
    await expect(remberMeText).toHaveText(secureBankValidation.rememberMe);

    const loginBtn = page.getByTestId("login-submit-btn");
    await expect(loginBtn).toBeVisible();
    await expect(loginBtn).toHaveText(secureBankValidation.signIn);

    const forgotPassword = page.getByTestId("forgot-password-link");
    await expect(forgotPassword).toBeVisible();
    await expect(forgotPassword).toHaveText(secureBankValidation.forgotPassword);
});

test("BANK-LOGIN-002-Verify username/email and password field", async ({ page }) => {
    await page.goto(secureBankLoginPath);

    const getEnterUserName = page.locator("input#login-username");
    await getEnterUserName.fill(secureBankTestData.validUser);
    await expect(getEnterUserName).toHaveValue(secureBankTestData.validUser);

    const getEnterPassword = page.locator("input#login-password");
    await getEnterPassword.fill(secureBankTestData.validPassword);
    await expect(getEnterPassword).toHaveValue(secureBankTestData.validPassword);
});

test("Login with valid credentials", async ({ page }) => {
    await page.goto(secureBankLoginPath);

    const enterUserName = page.locator("input#login-username");
    await enterUserName.fill(secureBankTestData.validUser);

    const enterPassword = page.locator("input#login-password");
    await enterPassword.fill(secureBankTestData.validPassword);

    await page.getByTestId("login-submit-btn").click();

    const getDashboardText = page.locator("span.text-sm");
    await expect(getDashboardText).toHaveText(secureBankValidation.secureBank);
});

test("BANK-LOGIN-004 | Login with invalid username", async ({ page }) => {
    await page.goto(secureBankLoginPath);

    const enterInValidUsername = page.locator("input#login-username");
    await enterInValidUsername.fill(secureBankTestData.invalidUser);

    const enterPassword = page.locator("input#login-password");
    await enterPassword.fill(secureBankTestData.validPassword);

    await page.getByTestId("login-submit-btn").click();

    const getErrorMessgae = page.getByTestId("login-error-message");
    await expect(getErrorMessgae).toHaveText(secureBankValidation.inValidError);
});
