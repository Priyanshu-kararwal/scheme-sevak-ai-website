// Test file to verify backend structure
console.log('Testing backend structure...');

// Test importing modules
try {
  const fastify = require('fastify');
  console.log('✓ Fastify imported successfully');
} catch (error) {
  console.error('✗ Failed to import Fastify:', error.message);
}

try {
  const bcrypt = require('bcrypt');
  console.log('✓ Bcrypt imported successfully');
} catch (error) {
  console.error('✗ Failed to import bcrypt:', error.message);
}

try {
  const jwt = require('jsonwebtoken');
  console.log('✓ JWT imported successfully');
} catch (error) {
  console.error('✗ Failed to import JWT:', error.message);
}

try {
  const { z } = require('zod');
  console.log('✓ Zod imported successfully');
} catch (error) {
  console.error('✗ Failed to import Zod:', error.message);
}

try {
  const { Pool } = require('pg');
  console.log('✓ PostgreSQL driver imported successfully');
} catch (error) {
  console.error('✗ Failed to import PostgreSQL driver:', error.message);
}

try {
  const { v4: uuidv4 } = require('uuid');
  console.log('✓ UUID imported successfully');
} catch (error) {
  console.error('✗ Failed to import UUID:', error.message);
}

console.log('Backend structure test completed.');