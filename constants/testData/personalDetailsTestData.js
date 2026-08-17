const personalDetailsTestData = {
  validUser: {
    firstName: "John",
    lastName: "Doe",
    womenfirstName: "Jessica",
    womenlastName: "Doe",
    phone: "9876543210",
    dob: "1990-01-01",
  },
  invalidUserData: {
    phoneNumberlessThan10: "987654321",
    phoneNumberMoreThan10: "98765432101",
    invalidPhoneNumber: "abcdefghij",
  },
};

module.exports = { personalDetailsTestData };
