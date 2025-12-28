const jwt = require("jsonwebtoken");
const inMemoryDB = require("../utils/inMemoryDB");

const authenticate = async (req, reply) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return reply.status(401).send({
        success: false,
        error: "Authorization header missing or invalid"
      });
    }
    
    const token = authHeader.substring(7); // Remove "Bearer " prefix
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user in in-memory DB
    const user = inMemoryDB.users.find(u => u.id === decoded.userId);
    
    if (!user) {
      return reply.status(401).send({
        success: false,
        error: "User not found"
      });
    }
    
    req.user = user;
  } catch (error) {
    return reply.status(401).send({
      success: false,
      error: "Invalid or expired token"
    });
  }
};

const adminOnly = async (req, reply) => {
  if (!req.user) {
    return reply.status(401).send({
      success: false,
      error: "Authentication required"
    });
  }
  
  if (!req.user.isAdmin) {
    return reply.status(403).send({
      success: false,
      error: "Admin access required"
    });
  }
};

module.exports = {
  authenticate,
  adminOnly
};