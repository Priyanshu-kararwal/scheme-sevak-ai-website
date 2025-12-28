const { register: registerService, login: loginService } = require("../services/authService");

const register = async (req, reply) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return reply.status(400).send({
        success: false,
        error: "Email and password are required"
      });
    }
    
    const { user, token } = await registerService(email, password);
    
    reply.status(201).send({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          isVerified: user.isVerified,
          isAdmin: user.isAdmin,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt
        },
        token
      }
    });
  } catch (error) {
    reply.status(400).send({
      success: false,
      error: error.message
    });
  }
};

const login = async (req, reply) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return reply.status(400).send({
        success: false,
        error: "Email and password are required"
      });
    }
    
    const { user, token } = await loginService(email, password);
    
    reply.send({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          isVerified: user.isVerified,
          isAdmin: user.isAdmin,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt
        },
        token
      }
    });
  } catch (error) {
    reply.status(401).send({
      success: false,
      error: error.message
    });
  }
};

const getCurrentUser = async (req, reply) => {
  try {
    reply.send({
      success: true,
      data: {
        id: req.user.id,
        email: req.user.email,
        isVerified: req.user.isVerified,
        isAdmin: req.user.isAdmin,
        createdAt: req.user.createdAt,
        updatedAt: req.user.updatedAt
      }
    });
  } catch (error) {
    reply.status(500).send({
      success: false,
      error: "Failed to fetch user data"
    });
  }
};

module.exports = {
  register,
  login,
  getCurrentUser
};