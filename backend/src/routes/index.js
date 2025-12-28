// This file registers all routes with the Fastify instance

const authRoutes = require("./authRoutes");
const profileRoutes = require("./profileRoutes");
const schemeRoutes = require("./schemeRoutes");
const adminRoutes = require("./adminRoutes");

module.exports = async function routes(fastify, opts) {
  fastify.register(authRoutes, { prefix: "/api/auth" });
  fastify.register(profileRoutes, { prefix: "/api/profile" });
  fastify.register(schemeRoutes, { prefix: "/api/schemes" });
  fastify.register(adminRoutes, { prefix: "/api/admin" });
};