const validationMessages = {
  loginFormValidation: {
    loginSuccess: "Login successful!",
    emailInvalid: "Enter a valid email address.",
    emailRequired: "Email is required.",
    passwordRequired: "Password is required.",
  },

  personalDetailsFormValidation: {
    firstNameRequired: "First name is required.",
    lastNameRequired: "Last name is required.",
    phoneRequired: "Phone is required.",
    dobRequired: "Date of birth is required.",
    genderRequired: "Please select your gender.",
    phoneInvalid: "Phone must be exactly 10 digits.",
  },
};

module.exports = { validationMessages };