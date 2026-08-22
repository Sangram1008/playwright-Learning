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

  secureBankValidation: {
    username: "Username",
    password: "Password",
    rememberMe: "Remember me",
    secureBank: "SecureBank",
    signIn: "Sign In",
    forgotPassword : "Forgot password?",
    inValidError : "The username or password you entered is incorrect.",

  }
};

module.exports = { validationMessages };