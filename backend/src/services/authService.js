const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const inMemoryDB = require("../utils/inMemoryDB");

const register = async (email, password) => {
  // Check if user already exists
  const existingUser = inMemoryDB.users.find(u => u.email === email);
  if (existingUser) {
    throw new Error("User already exists with this email");
  }
  
  // Hash password
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);
  
  // Create new user
  const newUser = {
    id: inMemoryDB.generateId(),
    email,
    passwordHash,
    isVerified: false,
    isAdmin: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  inMemoryDB.users.push(newUser);
  
  // Generate JWT token
  const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  
  return { user: newUser, token };
};

const login = async (email, password) => {
  // Find user by email
  const user = inMemoryDB.users.find(u => u.email === email);
  if (!user) {
    throw new Error("Invalid email or password");
  }
  
  // Check password
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    throw new Error("Invalid email or password");
  }
  
  // Generate JWT token
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  
  return { user, token };
};

module.exports = {
  register,
  login
};