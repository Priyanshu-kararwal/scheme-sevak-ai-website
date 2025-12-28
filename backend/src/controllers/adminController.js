const { 
  createScheme: createSchemeService,
  updateScheme: updateSchemeService,
  deleteScheme: deleteSchemeService
} = require("../services/schemeService");

const getAnalytics = async (req, reply) => {
  try {
    // Placeholder for analytics data
    // In a real implementation, this would query the in-memory DB for statistics
    const analytics = {
      totalUsers: 0,
      totalProfiles: 0,
      totalSchemes: 0,
      totalMatches: 0,
      topViewedSchemes: []
    };
    
    reply.send({
      success: true,
      data: analytics
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to fetch analytics"
    });
  }
};

const createScheme = async (req, reply) => {
  try {
    const schemeData = req.body;
    
    // Validate required fields
    if (!schemeData.name || !schemeData.state || !schemeData.category) {
      return reply.status(400).send({
        success: false,
        error: "Name, state, and category are required"
      });
    }
    
    const scheme = await createSchemeService(schemeData);
    
    reply.status(201).send({
      success: true,
      data: scheme
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to create scheme"
    });
  }
};

const updateScheme = async (req, reply) => {
  try {
    const { id } = req.params;
    const schemeData = req.body;
    
    const scheme = await updateSchemeService(id, schemeData);
    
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
      error: "Failed to update scheme"
    });
  }
};

const deleteScheme = async (req, reply) => {
  try {
    const { id } = req.params;
    
    const scheme = await deleteSchemeService(id);
    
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
      error: "Failed to delete scheme"
    });
  }
};

module.exports = {
  getAnalytics,
  createScheme,
  updateScheme,
  deleteScheme
};