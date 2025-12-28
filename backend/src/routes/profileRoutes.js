const { getProfile, saveProfile } = require("../controllers/profileController");
const { authenticate } = require("../middlewares/authMiddleware");

async function profileRoutes(fastify, opts) {
  // GET /api/profile
  fastify.get("/", { preHandler: authenticate }, getProfile);
  
  // POST /api/profile
  fastify.post("/", { preHandler: authenticate }, saveProfile);
}

module.exports = profileRoutes;