const { test, expect } = require("@playwright/test");

const { F02_PersonalDetails } = require("../pageObject/F02-PersonalDetails");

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

const firstName = "John";
const lastName = "Doe";
const phone = "1234567890";
const dob = "1990-01-01";

const firstNameErrorMessage = "First name is required.";
const lastNameErrorMessage = "Last name is required.";
const phoneErrorMessage = "Phone is required.";
const dobErrorMessage = "Date of birth is required.";
const genderErrorMessage = "Please select your gender.";

const invalidPhoneErrorMessage = "Phone must be exactly 10 digits.";

test.only("F02-TC01 - Enter all valid details", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails(phone);
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.getSuceessDetails(
    `Saved: ${firstName} ${lastName}`,
  );
});

test.only("F02-TC02 - Leave all required fields empty", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.clickSubmitButton();
  
  await personalDetailsPage.verifyFirstNameError(firstNameErrorMessage);
  await personalDetailsPage.verifyLastNameError(lastNameErrorMessage);
  await personalDetailsPage.verifyPhoneError(phoneErrorMessage);
  await personalDetailsPage.verifyDOBError(true, dobErrorMessage);
  await personalDetailsPage.verifyGenderError(genderErrorMessage);
});

test.only("F02-TC03 - Enter invalid phone", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();

  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("abcdefghij");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(invalidPhoneErrorMessage);
});

test.only("F02-TC04 - Enter phone with less than 10 digits", async ({
  page,
}) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("987654321");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(invalidPhoneErrorMessage);
});

test.only("F02-TC05 - Enter phone with more than 10 digits", async ({
  page,
}) => {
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

test.only("F02-TC06 - Enter valid DOB", async ({ page }) => {
  const personalDetailsPage = new F02_PersonalDetails(page);

  await personalDetailsPage.open();
  await personalDetailsPage.enterFirstNameDetails(firstName);
  await personalDetailsPage.enterLastNameDetails(lastName);
  await personalDetailsPage.enterPhoneDetails("98765432101");
  await personalDetailsPage.enterDOBDetails(dob);
  await personalDetailsPage.verifyDOBError(false);
  await personalDetailsPage.selectMaleGender();
  await personalDetailsPage.clickSubmitButton();

  await personalDetailsPage.verifyPhoneError(invalidPhoneErrorMessage);
});

test.only("F02-TC07 - Select Male", async ({ page }) => {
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

test.only("F02-TC08 - Select Female", async ({ page }) => {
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
