const { createScheme } = require('./models/User');

// Sample schemes data
const sampleSchemes = [
  {
    name: "Pradhan Mantri Awas Yojana",
    shortName: "PMAY",
    state: "ALL",
    category: "housing",
    minAge: 18,
    maxAge: 65,
    minIncome: null,
    maxIncome: 1800000, // 18 lakhs
    targetGender: "ANY",
    disabilityRequired: false,
    description: "Provides affordable housing to the urban poor.",
    benefits: "Financial assistance for construction/purchase of house.",
    documentsRequired: ["Aadhaar Card", "Income Certificate", "Address Proof"],
    applicationUrl: "https://pmaymis.gov.in/",
    isActive: true
  },
  {
    name: "Mahatma Gandhi National Rural Employment Guarantee Act",
    shortName: "MGNREGA",
    state: "ALL",
    category: "employment",
    minAge: 18,
    maxAge: 60,
    minIncome: null,
    maxIncome: null,
    targetGender: "ANY",
    disabilityRequired: false,
    description: "Guarantees 100 days of wage employment in a financial year to rural households.",
    benefits: "100 days of unskilled manual work per household per year.",
    documentsRequired: ["Aadhaar Card", "Job Card"],
    applicationUrl: "https://nrega.nic.in/",
    isActive: true
  },
  {
    name: "Pradhan Mantri Ujjwala Yojana",
    shortName: "PMUY",
    state: "ALL",
    category: "energy",
    minAge: 18,
    maxAge: null,
    minIncome: null,
    maxIncome: 200000, // 2 lakhs
    targetGender: "FEMALE",
    disabilityRequired: false,
    description: "Provides LPG connections to women from Below Poverty Line (BPL) households.",
    benefits: "Free LPG gas cylinder connection.",
    documentsRequired: ["Aadhaar Card", "BPL Certificate", "Photograph"],
    applicationUrl: "https://pmuy.gov.in/",
    isActive: true
  }
];

// Seed the database with sample schemes
const seedDatabase = async () => {
  try {
    console.log('Seeding database with sample schemes...');
    
    for (const scheme of sampleSchemes) {
      await createScheme(scheme);
      console.log(`Created scheme: ${scheme.name}`);
    }
    
    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedDatabase();