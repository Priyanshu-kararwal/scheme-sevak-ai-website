const { 
  getAnalytics,
  createScheme, 
  updateScheme, 
  deleteScheme
} = require("../controllers/adminController");
const { authenticate, adminOnly } = require("../middlewares/authMiddleware");

async function adminRoutes(fastify, opts) {
  // Apply auth and admin middleware to all routes in this group
  fastify.addHook("preHandler", authenticate);
  fastify.addHook("preHandler", adminOnly);
  
  // POST /api/admin/schemes
  fastify.post("/schemes", createScheme);
  
  // PUT /api/admin/schemes/:id
  fastify.put("/schemes/:id", updateScheme);
  
  // DELETE /api/admin/schemes/:id
  fastify.delete("/schemes/:id", deleteScheme);
  
  // GET /api/admin/analytics
  fastify.get("/analytics", getAnalytics);
}

module.exports = adminRoutes;