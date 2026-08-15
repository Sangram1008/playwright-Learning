const { expect } = require("@playwright/test");

class F01_LoginPage {

  constructor(page) {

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

  async loginData(email, password) {
    await this.emailInput.type(email);
    await this.passwordInput.type(password);
    await this.loginBtn.click();
  }

  async loginSuccess(successMessageText) {
    await expect(this.loginSuccessMessage).toContainText(successMessageText);
  }

  async verifyEmailValidation(emailValidationText) {
    await expect(this.emailValidation).toContainText(emailValidationText);
  }

  async verifyPasswordValidation(passwordValidationText) {
    await expect(this.passwordValidation).toContainText(passwordValidationText);
  }

  async loginResetButton() {
    await this.resetBtn.click();
  }

  async getEmailBoxValue(emailValue) {
    await expect(this.emailInputBoxValue).toHaveValue(emailValue);
  }

  async getPasswordBoxValue(passwordValue) {
    await expect(this.passwordInputBoxValue).toHaveValue(passwordValue);
  }
}

module.exports = { F01_LoginPage };