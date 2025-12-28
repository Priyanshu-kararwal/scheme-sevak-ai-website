const { register, login, getCurrentUser } = require("../controllers/authController");
const { authenticate } = require("../middlewares/authMiddleware");

async function authRoutes(fastify, opts) {
  // POST /api/auth/register
  fastify.post("/register", register);
  
  // POST /api/auth/login
  fastify.post("/login", login);
  
  // GET /api/auth/me
  fastify.get("/me", { preHandler: authenticate }, getCurrentUser);
}

module.exports = authRoutes;