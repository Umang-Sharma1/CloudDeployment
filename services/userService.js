// now this is register service.js will contain all the logic for registering
const User = require("../models/userModel");
const createUser = async (userData) => {
  // here i have the userData in the form of array

  console.log("user data line number 7 is ------------------", userData);
  const uploadedUser = await User.insertMany(userData);

  console.log("uploaded user ----------------", uploadedUser);

  return uploadedUser;
};

module.exports = { createUser };
