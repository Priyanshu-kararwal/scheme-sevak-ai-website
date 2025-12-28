const { 
  listSchemes: listSchemesService, 
  getSchemeById: getSchemeByIdService 
} = require("../services/schemeService");

const { 
  checkEligibility: checkEligibilityService,
  saveMatches: saveMatchesService
} = require("../services/eligibilityService");

const { getProfile: getProfileService } = require("../services/profileService");

const getAllSchemes = async (req, reply) => {
  try {
    const { state, category, activeOnly } = req.query;
    const filters = {};
    
    if (state) filters.state = state;
    if (category) filters.category = category;
    if (activeOnly !== undefined) filters.activeOnly = activeOnly === "true";
    
    const schemes = await listSchemesService(filters);
    
    reply.send({
      success: true,
      data: schemes
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to fetch schemes"
    });
  }
};

const getSchemeById = async (req, reply) => {
  try {
    const { id } = req.params;
    const scheme = await getSchemeByIdService(id);
    
    if (!scheme) {
      return reply.status(404).send({
        success: false,
        error: "Scheme not found"
      });
    }
    
    reply.send({
      success: true,
      data: scheme
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to fetch scheme"
    });
  }
};

const checkEligibilityForSchemes = async (req, reply) => {
  try {
    const { useProfile, profile } = req.body;
    let profileToUse;
    
    if (useProfile === true) {
      // Use stored profile
      profileToUse = await getProfileService(req.user.id);
      if (!profileToUse) {
        return reply.status(400).send({
          success: false,
          error: "No profile found for user. Please create a profile first."
        });
      }
    } else if (profile) {
      // Use provided profile
      profileToUse = profile;
    } else {
      return reply.status(400).send({
        success: false,
        error: "Either useProfile must be true or profile must be provided"
      });
    }
    
    // Get all active schemes
    const schemes = await listSchemesService({ activeOnly: true });
    
    // Check eligibility using local rule-based engine
    const matches = await checkEligibilityService(profileToUse, schemes);
    
    // Save matches to database
    await saveMatchesService(req.user.id, profileToUse.id, matches);
    
    reply.send({
      success: true,
      data: {
        profileUsed: profileToUse,
        schemes: matches
      }
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to check eligibility"
    });
  }
};

module.exports = {
  getAllSchemes,
  getSchemeById,
  checkEligibilityForSchemes
};