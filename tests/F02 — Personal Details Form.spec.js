const { test, expect } = require("@playwright/test");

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

const url = "https://qaplayground.com/practice/forms";

test("F02-TC01 - Enter all valid details", async ({ page }) => {
  await page.goto(url);

  await page.locator("input#firstName").fill("John");
  await page.locator("input#lastName").fill("Doe");
  await page.locator("input#phone").fill("1234567890");

  await page.locator("#dob").fill("1990-01-01");

  await page.locator("input#gender-male").check();
  await page.locator("#personalSubmitBtn").click();

  const getSuccessPage = await page.locator("#personalResult");
  await expect(getSuccessPage).toContainText("Saved: John Doe");
});

test("F02-TC02 | Leave all required fields empty", async ({ page }) => {
  await page.goto(url);

  await page.locator("#personalSubmitBtn").click();

  const firstNameError = page.locator("#firstNameError");
  await expect(firstNameError).toContainText("First name is required.");

  const lastNameError = page.locator("#lastNameError");
  await expect(lastNameError).toContainText("Last name is required.");

  const phoneError = page.locator("#phoneError");
  await expect(phoneError).toContainText("Phone is required.");

  const dobError = page.locator("#dobError");
  await expect(dobError).toContainText("Date of birth is required.");

  const genderError = page.locator("#genderError");
  await expect(genderError).toContainText("Please select your gender.");
});
