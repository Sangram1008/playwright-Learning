const { test, expect } = require("@playwright/test");

const { F02_PersonalDetails } = require("../pageObject/F02-PersonalDetails");
const { validationMessages } = require("../constants/validationMessages");
const {
  personalDetailsTestData,
} = require("../constants/testData/personalDetailsTestData");

// | TC ID    | Test case                              | Expected result                       |
// | -------- | -------------------------------------- | ------------------------------------- |
// | F02-TC01 | Enter all valid details                | Form saves successfully               |
// | F02-TC02 | Leave all required fields empty        | Required errors displayed             |
// | F02-TC03 | Enter invalid phone                    | Phone validation displayed            |
// | F02-TC04 | Enter phone with less than 10 digits   | Validation displayed                  |
// | F02-TC05 | Enter phone with more than 10 digits   | Validation displayed                  |
// | F02-TC06 | Enter valid DOB                        | DOB accepted                          |
// | F02-TC07 | Select Male                            | Male selected                         |
// | F02-TC08 | Select Female                          | Female selected and Male unchecked    |
// | F02-TC09 | Select Other                           | Other selected                        |
// | F02-TC10 | Click Reset                            | All fields return to default          |
// | F02-TC11 | Submit with only some fields populated | Appropriate required errors displayed |

const user = personalDetailsTestData.validUser;
const personalDetailsValidation =
  validationMessages.personalDetailsFormValidation;

test("F02-TC01 - Enter all valid details", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(user.firstName);
  await personalDetailsPage.enterLastNameDetails(user.lastName);
  await personalDetailsPage.enterPhoneDetails(user.phone);
  await personalDetailsPage.enterDOBDetails(user.dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.getSuceessDetails(
    `Saved: ${user.firstName} ${user.lastName}`,
  );
});

test("F02-TC02 - Leave all required fields empty", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyFirstNameError(
    personalDetailsValidation.firstNameRequired
  );
  await personalDetailsPage.verifyLastNameError(
    personalDetailsValidation.lastNameRequired
  );
  await personalDetailsPage.verifyPhoneError(
    personalDetailsValidation.phoneRequired
  );
  await personalDetailsPage.verifyDOBError(
    true,
    personalDetailsValidation.dobRequired
  );
  await personalDetailsPage.verifyGenderError(
    personalDetailsValidation.genderRequired
  );
});

test("F02-TC03 - Enter invalid phone", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();

  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("abcdefghij");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(
    personalDetailsValidation.phoneInvalid
  );
});

test("F02-TC04 - Enter phone with less than 10 digits", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("987654321");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(
    personalDetailsValidation.phoneInvalid
  );
});

test("F02-TC05 - Enter phone with more than 10 digits", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("98765432101");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(invalidPhoneErrorMessage);
});

test("F02-TC06 - Enter valid DOB", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("98765432101");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.verifyDOBError(false);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(
    personalDetailsValidation.phoneInvalid
  );
});

test("F02-TC07 - Select Male", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("98765432101");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.verifyDOBError(false);

  await personalDetailsPage.selectMaleGender();
  await expect(personalDetailsPage.maleGenderCheckbox).toHaveValue("male");

  await personalDetailsPage.clickSubmitButton();
});

test("F02-TC08 - Select Female", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("98765432101");
  await personalDetailsPage.enterDOBDetails(dob);

  await personalDetailsPage.selectFemaleGender();
  await expect(personalDetailsPage.femaleGenderCheckbox).toHaveValue("female");
  await expect(personalDetailsPage.maleGenderCheckbox).not.toBeChecked();

  await personalDetailsPage.clickSubmitButton();
});
