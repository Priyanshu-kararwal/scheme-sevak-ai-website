// Database initialization script
// This script creates the necessary tables and inserts sample data

const { initializeDatabase } = require('./config/db');
const { createScheme } = require('./models/User');
const { hashPassword } = require('./utils/authUtils');
const { pool } = require('./config/db');

async function initializeWithSampleData() {
  try {
    console.log('Initializing database...');
    await initializeDatabase();
    
    console.log('Creating sample admin user...');
    const client = await pool.connect();
    
    try {
      // Create an admin user for testing
      const adminPassword = await hashPassword('admin123');
      await client.query(
        `INSERT INTO users (email, password_hash, is_verified, is_admin) 
         VALUES ($1, $2, $3, $4) 
         ON CONFLICT (email) DO NOTHING`,
        ['admin@schemesevak.ai', adminPassword, true, true]
      );
      
      console.log('Created admin user: admin@schemesevak.ai / admin123');
    } finally {
      client.release();
    }
    
    console.log('Database initialized with sample data!');
    console.log('You can now start the server with: npm run dev');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  }
}

// Run the initialization if this file is executed directly
if (require.main === module) {
  initializeWithSampleData();
}

module.exports = { initializeWithSampleData };