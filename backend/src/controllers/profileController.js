const { getProfile: getProfileService, saveProfile: saveProfileService } = require("../services/profileService");

const getProfile = async (req, reply) => {
  try {
    const profile = await getProfileService(req.user.id);
    
    reply.send({
      success: true,
      data: profile || null
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to fetch profile"
    });
  }
};

const saveProfile = async (req, reply) => {
  try {
    const profileData = req.body;
    
    // Validate required fields
    if (!profileData.age || !profileData.incomeRange || !profileData.state || 
        !profileData.education || profileData.disability === undefined || 
        !profileData.gender) {
      return reply.status(400).send({
        success: false,
        error: "All profile fields are required"
      });
    }
    
    const profile = await saveProfileService(req.user.id, profileData);
    
    reply.send({
      success: true,
      data: profile
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to save profile"
    });
  }
};

module.exports = {
  getProfile,
  saveProfile
};