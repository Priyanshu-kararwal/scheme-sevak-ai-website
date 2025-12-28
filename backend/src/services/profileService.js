const inMemoryDB = require("../utils/inMemoryDB");

const getProfile = async (userId) => {
  const profile = inMemoryDB.profiles.find(p => p.userId === userId);
  return profile || null;
};

const saveProfile = async (userId, profileData) => {
  // Check if profile already exists
  const existingIndex = inMemoryDB.profiles.findIndex(p => p.userId === userId);
  
  const profile = {
    id: existingIndex === -1 ? inMemoryDB.generateId() : inMemoryDB.profiles[existingIndex].id,
    userId,
    age: profileData.age,
    incomeRange: profileData.incomeRange,
    state: profileData.state,
    education: profileData.education,
    disability: profileData.disability,
    gender: profileData.gender,
    preferredLanguage: profileData.preferredLanguage || "en",
    createdAt: existingIndex === -1 ? new Date().toISOString() : inMemoryDB.profiles[existingIndex].createdAt,
    updatedAt: new Date().toISOString()
  };
  
  if (existingIndex === -1) {
    // Create new profile
    inMemoryDB.profiles.push(profile);
  } else {
    // Update existing profile
    inMemoryDB.profiles[existingIndex] = profile;
  }
  
  return profile;
};

module.exports = {
  getProfile,
  saveProfile
};