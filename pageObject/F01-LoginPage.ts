import { expect, type Locator, type Page } from "@playwright/test";

class F01_LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly loginSuccessMessage: Locator;
  readonly emailValidation: Locator;
  readonly passwordValidation: Locator;
  readonly resetBtn: Locator;
  readonly emailInputBoxValue: Locator;
  readonly passwordInputBoxValue: Locator;

  constructor(page: Page) {

    this.page = page;
    this.emailInput = page.locator("input#login-email");
    this.passwordInput = page.locator("input#login-password");
    this.loginBtn = page.locator("#loginSubmitBtn");

    this.loginSuccessMessage = page.locator("#loginResult");

    this.emailValidation = page.locator("#loginEmailError");
    this.passwordValidation = page.locator("#loginPasswordError");

    this.resetBtn = page.locator("#loginResetBtn");

    this.emailInputBoxValue = page.locator("input#login-email");
    this.passwordInputBoxValue = page.locator("input#login-password");
  }

  async open() {
    await this.page.goto("https://qaplayground.com/practice/forms");
  }

  async loginData(email: string, password: string) {
    await this.emailInput.type(email);
    await this.passwordInput.type(password);
    await this.loginBtn.click();
  }

  async loginSuccess(successMessageText: string) {
    await expect(this.loginSuccessMessage).toContainText(successMessageText);
  }

  async verifyEmailValidation(emailValidationText: string) {
    await expect(this.emailValidation).toContainText(emailValidationText);
  }

  async verifyPasswordValidation(passwordValidationText: string) {
    await expect(this.passwordValidation).toContainText(passwordValidationText);
  }

  async loginResetButton() {
    await this.resetBtn.click();
  }

  async getEmailBoxValue(emailValue: string) {
    await expect(this.emailInputBoxValue).toHaveValue(emailValue);
  }

  async getPasswordBoxValue(passwordValue: string) {
    await expect(this.passwordInputBoxValue).toHaveValue(passwordValue);
  }
}

export { F01_LoginPage };