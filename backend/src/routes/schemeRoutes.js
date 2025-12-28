const { 
  getAllSchemes, 
  getSchemeById, 
  checkEligibilityForSchemes 
} = require("../controllers/schemeController");
const { authenticate } = require("../middlewares/authMiddleware");

async function schemeRoutes(fastify, opts) {
  // GET /api/schemes
  fastify.get("/", getAllSchemes);
  
  // GET /api/schemes/:id
  fastify.get("/:id", getSchemeById);
  
  // POST /api/schemes/check-eligibility
  fastify.post("/check-eligibility", { preHandler: authenticate }, checkEligibilityForSchemes);
}

module.exports = schemeRoutes;