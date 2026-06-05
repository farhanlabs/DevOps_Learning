// Yeh ek simple function hai jo check karta hai ki user ne apna naam dala hai ya nahi
const validateUser = (username) => {
  if (!username) {
    throw new Error("Username is required"); // Agar username khali hai, toh error bhej do
  }
  return `Welcome ${username}`; // Agar username sahi hai, toh welcome message bhej do
};

// Yeh line sabse zaroori hai. Iska matlab hai hum is function ko is file se baahar bhej rahe hain taaki koi aur file (jaise test file) use use kar sake.
module.exports = { validateUser };