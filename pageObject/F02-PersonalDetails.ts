import { expect, type Locator, type Page } from "@playwright/test";

class F02_PersonalDetails {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly phoneInput: Locator;
  readonly dobInput: Locator;
  readonly maleGenderCheckbox: Locator;
  readonly femaleGenderCheckbox: Locator;
  readonly otherGenderCheckbox: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly getSuccessDetails: Locator;
  readonly firstNameError: Locator;
  readonly lastNameError: Locator;
  readonly phoneError: Locator;
  readonly dobError: Locator;
  readonly genderError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.locator("input#firstName");
    this.lastNameInput = page.locator("input#lastName");
    this.phoneInput = page.locator("input#phone");
    this.dobInput = page.locator("#dob");
    this.maleGenderCheckbox = page.locator("input#gender-male");
    this.femaleGenderCheckbox = page.locator("input#gender-female");
    this.otherGenderCheckbox = page.locator("input#gender-other");
    this.submitButton = page.locator("#personalSubmitBtn");
    this.resetButton = page.locator("button[data-testid='btn-personal-reset']");

    this.getSuccessDetails = page.locator("#personalResult");
    this.firstNameError = page.locator("#firstNameError");
    this.lastNameError = page.locator("#lastNameError");
    this.phoneError = page.locator("#phoneError");
    this.dobError = page.locator("#dobError");
    this.genderError = page.locator("#genderError");
  }

  async open() {
    await this.page.goto("https://qaplayground.com/practice/forms");
  }

  async enterFirstNameDetails(firstNamer: string) {
    await this.firstNameInput.fill(firstNamer);
  }

  async enterLastNameDetails(lastNamer: string) {
    await this.lastNameInput.fill(lastNamer);
  }

  async enterPhoneDetails(phoneNumber: string) {
    await this.phoneInput.fill(phoneNumber);
  }

  async enterDOBDetails(dob: string) {
    await this.dobInput.fill(dob);
  }

  async selectMaleGender() {
    await this.maleGenderCheckbox.check();
  }

  async selectFemaleGender() {
    await this.femaleGenderCheckbox.check();
  }

  async selectOtherGender() {
    await this.otherGenderCheckbox.check();
  }

  async clickSubmitButton() {
    await this.submitButton.click();
  }

  async getSuceessDetails(successText: string) {
    await expect(this.getSuccessDetails).toContainText(successText);
  }

  async verifyFirstNameError(firstNameErrorText: string) {
    await expect(this.firstNameError).toContainText(firstNameErrorText);
  }

  async verifyLastNameError(lastNameErrorText: string) {
    await expect(this.lastNameError).toContainText(lastNameErrorText);
  }

  async verifyPhoneError(phoneErrorText: string) {
    await expect(this.phoneError).toContainText(phoneErrorText);
  }

  async verifyDOBError(validate: boolean, dobErrorText = "") {
    if (validate) {
      await expect(this.dobError).toContainText(dobErrorText);
    } else {
      await expect(this.dobError).not.toBeVisible();
    }
  }

  async verifyGenderError(genderErrorText: string) {
    await expect(this.genderError).toContainText(genderErrorText);
  }

  async clickReset() {
    await this.resetButton.click();
  }
}

export { F02_PersonalDetails };
