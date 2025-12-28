const { pool } = require('../config/db');
const { hashPassword } = require('../utils/authUtils');

// User model
const createUser = async (email, password) => {
  const client = await pool.connect();
  try {
    const passwordHash = await hashPassword(password);
    const result = await client.query(
      `INSERT INTO users (email, password_hash, is_verified, is_admin) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, email, is_verified, is_admin, created_at, updated_at`,
      [email, passwordHash, false, false]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const findUserByEmail = async (email) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT id, email, password_hash, is_verified, is_admin, created_at, updated_at 
       FROM users WHERE email = $1`,
      [email]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const findUserById = async (id) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT id, email, is_verified, is_admin, created_at, updated_at 
       FROM users WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

// UserProfile model
const createUserProfile = async (userId, profileData) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `INSERT INTO user_profiles 
       (user_id, age, income_range, state, education, disability, gender, preferred_language) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [
        userId,
        profileData.age,
        profileData.incomeRange,
        profileData.state,
        profileData.education,
        profileData.disability,
        profileData.gender,
        profileData.preferredLanguage
      ]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const getUserProfileByUserId = async (userId) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT * FROM user_profiles WHERE user_id = $1`,
      [userId]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const updateUserProfile = async (userId, profileData) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `UPDATE user_profiles 
       SET age = $2, income_range = $3, state = $4, education = $5, 
           disability = $6, gender = $7, preferred_language = $8, updated_at = NOW()
       WHERE user_id = $1 
       RETURNING *`,
      [
        userId,
        profileData.age,
        profileData.incomeRange,
        profileData.state,
        profileData.education,
        profileData.disability,
        profileData.gender,
        profileData.preferredLanguage
      ]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

// Scheme model
const createScheme = async (schemeData) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `INSERT INTO schemes 
       (name, short_name, state, category, min_age, max_age, min_income, max_income,
        target_gender, disability_required, description, benefits, documents_required, application_url, is_active) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) 
       RETURNING *`,
      [
        schemeData.name,
        schemeData.shortName,
        schemeData.state,
        schemeData.category,
        schemeData.minAge,
        schemeData.maxAge,
        schemeData.minIncome,
        schemeData.maxIncome,
        schemeData.targetGender,
        schemeData.disabilityRequired,
        schemeData.description,
        schemeData.benefits,
        JSON.stringify(schemeData.documentsRequired),
        schemeData.applicationUrl,
        schemeData.isActive !== undefined ? schemeData.isActive : true
      ]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const getAllSchemes = async (filters = {}) => {
  const client = await pool.connect();
  try {
    let query = 'SELECT * FROM schemes WHERE 1=1';
    const values = [];
    let paramCount = 0;
    
    if (filters.state) {
      paramCount++;
      query += ` AND (state = $${paramCount} OR state = 'ALL')`;
      values.push(filters.state);
    }
    
    if (filters.category) {
      paramCount++;
      query += ` AND category = $${paramCount}`;
      values.push(filters.category);
    }
    
    if (filters.activeOnly !== false) {
      paramCount++;
      query += ` AND is_active = $${paramCount}`;
      values.push(true);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const result = await client.query(query, values);
    return result.rows;
  } finally {
    client.release();
  }
};

const getSchemeById = async (id) => {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM schemes WHERE id = $1', [id]);
    return result.rows[0];
  } finally {
    client.release();
  }
};

const updateScheme = async (id, schemeData) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `UPDATE schemes 
       SET name = $2, short_name = $3, state = $4, category = $5, min_age = $6, max_age = $7,
           min_income = $8, max_income = $9, target_gender = $10, disability_required = $11,
           description = $12, benefits = $13, documents_required = $14, application_url = $15,
           is_active = $16, updated_at = NOW()
       WHERE id = $1 
       RETURNING *`,
      [
        id,
        schemeData.name,
        schemeData.shortName,
        schemeData.state,
        schemeData.category,
        schemeData.minAge,
        schemeData.maxAge,
        schemeData.minIncome,
        schemeData.maxIncome,
        schemeData.targetGender,
        schemeData.disabilityRequired,
        schemeData.description,
        schemeData.benefits,
        JSON.stringify(schemeData.documentsRequired),
        schemeData.applicationUrl,
        schemeData.isActive
      ]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const deleteScheme = async (id) => {
  const client = await pool.connect();
  try {
    // Soft delete - set is_active to false
    const result = await client.query(
      'UPDATE schemes SET is_active = false, updated_at = NOW() WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

// UserSchemeMatch model
const createUserSchemeMatch = async (userId, profileId, schemeId, reason) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `INSERT INTO user_scheme_matches (user_id, profile_id, scheme_id, reason) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [userId, profileId, schemeId, reason]
    );
    return result.rows[0];
  } finally {
    client.release();
  }
};

const getUserSchemeMatches = async (userId) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT usm.*, s.name as scheme_name, s.description as scheme_description
       FROM user_scheme_matches usm
       JOIN schemes s ON usm.scheme_id = s.id
       WHERE usm.user_id = $1
       ORDER BY usm.matched_at DESC`,
      [userId]
    );
    return result.rows;
  } finally {
    client.release();
  }
};

module.exports = {
  // User methods
  createUser,
  findUserByEmail,
  findUserById,
  
  // UserProfile methods
  createUserProfile,
  getUserProfileByUserId,
  updateUserProfile,
  
  // Scheme methods
  createScheme,
  getAllSchemes,
  getSchemeById,
  updateScheme,
  deleteScheme,
  
  // UserSchemeMatch methods
  createUserSchemeMatch,
  getUserSchemeMatches
};