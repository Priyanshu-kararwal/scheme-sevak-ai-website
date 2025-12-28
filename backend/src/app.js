const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
const db = require("./config/db");

fastify.register(cors, {
  origin: ["http://localhost:3000", "https://*.vercel.app"],
  credentials: true,
});

// Initialize In-Memory DB
db.connect();

// Register routes
fastify.register(require("./routes"));

// Health Check Route
fastify.get("/health", async () => {
  return {
    success: true,
    message: "Backend is healthy 🚀 (In-Memory Mode)",
  };
});

module.exports = fastify;