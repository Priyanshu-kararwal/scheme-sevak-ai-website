const inMemoryDB = require("../utils/inMemoryDB");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const seedDatabase = async () => {
  console.log("🌱 Seeding database with default data...");
  
  // Create default admin user if it doesn't exist
  const adminExists = inMemoryDB.users.some(u => u.email === "admin@schemesevak.ai");
  if (!adminExists) {
    const saltRounds = 10;
    const adminPasswordHash = await bcrypt.hash("admin123", saltRounds);
    
    const adminUser = {
      id: inMemoryDB.generateId(),
      email: "admin@schemesevak.ai",
      passwordHash: adminPasswordHash,
      isVerified: true,
      isAdmin: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    inMemoryDB.users.push(adminUser);
    console.log("✅ Created default admin user: admin@schemesevak.ai / admin123");
  }
  
  // Create sample schemes if none exist
  if (inMemoryDB.schemes.length === 0) {
    const sampleSchemes = [
      {
        id: inMemoryDB.generateId(),
        name: "Education Scholarship Scheme",
        shortName: "ESS",
        state: "ALL",
        category: "education",
        minAge: 18,
        maxAge: 25,
        minIncome: null,
        maxIncome: 500000, // 5 lakhs
        targetGender: "ANY",
        disabilityRequired: false,
        description: "Scholarship program for students pursuing higher education.",
        benefits: "Financial assistance for tuition fees and educational expenses.",
        documentsRequired: ["Aadhaar Card", "Income Certificate", "Academic Records"],
        applicationUrl: "https://education.gov.in/scholarship",
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: inMemoryDB.generateId(),
        name: "Senior Citizen Health Insurance",
        shortName: "SCHI",
        state: "ALL",
        category: "health",
        minAge: 60,
        maxAge: null,
        minIncome: null,
        maxIncome: null,
        targetGender: "ANY",
        disabilityRequired: false,
        description: "Comprehensive health insurance coverage for senior citizens.",
        benefits: "Full medical coverage including hospitalization and medicines.",
        documentsRequired: ["Aadhaar Card", "Age Proof", "Medical Certificate"],
        applicationUrl: "https://health.gov.in/senior-insurance",
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: inMemoryDB.generateId(),
        name: "Women Empowerment Initiative",
        shortName: "WEI",
        state: "ALL",
        category: "employment",
        minAge: 18,
        maxAge: 50,
        minIncome: null,
        maxIncome: 300000, // 3 lakhs
        targetGender: "FEMALE",
        disabilityRequired: false,
        description: "Program to support women entrepreneurs and professionals.",
        benefits: "Training, mentorship, and financial assistance for business ventures.",
        documentsRequired: ["Aadhaar Card", "Income Certificate", "Business Plan"],
        applicationUrl: "https://womenempowerment.gov.in",
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    inMemoryDB.schemes.push(...sampleSchemes);
    console.log("✅ Created 3 sample schemes");
  }
  
  console.log("✅ Database seeding completed!");
};

module.exports = {
  connect: async () => {
    console.log("✅ Using In-Memory Database (No PostgreSQL)");
    await seedDatabase();
    return inMemoryDB;
  },
};