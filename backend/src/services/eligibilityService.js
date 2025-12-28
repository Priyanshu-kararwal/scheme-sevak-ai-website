const inMemoryDB = require("../utils/inMemoryDB");

// Helper function to convert income range to numeric value
const convertIncomeRangeToValue = (incomeRange) => {
  switch (incomeRange) {
    case "0-2L": return 100000;   // 1 lakh
    case "2-5L": return 350000;   // 3.5 lakhs
    case "5-10L": return 750000;  // 7.5 lakhs
    case "10L+": return 1500000;  // 15 lakhs
    default: return 0;
  }
};

// Helper function to generate eligibility reason
const generateEligibilityReason = (profile, scheme) => {
  const reasons = [];
  
  if (scheme.minAge !== null && scheme.maxAge !== null) {
    reasons.push(`Age between ${scheme.minAge}-${scheme.maxAge} years`);
  } else if (scheme.minAge !== null) {
    reasons.push(`Minimum age ${scheme.minAge} years`);
  } else if (scheme.maxAge !== null) {
    reasons.push(`Maximum age ${scheme.maxAge} years`);
  }
  
  if (scheme.minIncome !== null && scheme.maxIncome !== null) {
    reasons.push(`Annual income between ₹${scheme.minIncome.toLocaleString()}-₹${scheme.maxIncome.toLocaleString()}`);
  } else if (scheme.minIncome !== null) {
    reasons.push(`Minimum annual income ₹${scheme.minIncome.toLocaleString()}`);
  } else if (scheme.maxIncome !== null) {
    reasons.push(`Maximum annual income ₹${scheme.maxIncome.toLocaleString()}`);
  }
  
  if (scheme.state !== "ALL") {
    reasons.push(`Resident of ${scheme.state}`);
  }
  
  if (scheme.targetGender !== "ANY") {
    reasons.push(`Gender: ${scheme.targetGender.toLowerCase()}`);
  }
  
  if (scheme.disabilityRequired === true) {
    reasons.push("Disability certificate required");
  }
  
  return reasons.join(", ") || "Meets all eligibility criteria";
};

// Local rule-based matching engine
const checkEligibility = async (profile, schemes) => {
  const matches = [];
  
  for (const scheme of schemes) {
    // Skip inactive schemes
    if (scheme.isActive === false) continue;
    
    // Age check
    if (scheme.minAge !== null && profile.age < scheme.minAge) {
      continue; // Not eligible
    }
    
    if (scheme.maxAge !== null && profile.age > scheme.maxAge) {
      continue; // Not eligible
    }
    
    // Income check
    if (scheme.minIncome !== null || scheme.maxIncome !== null) {
      // Convert income range to numeric value for comparison
      const incomeValue = convertIncomeRangeToValue(profile.incomeRange);
      
      if (scheme.minIncome !== null && incomeValue < scheme.minIncome) {
        continue; // Not eligible
      }
      
      if (scheme.maxIncome !== null && incomeValue > scheme.maxIncome) {
        continue; // Not eligible
      }
    }
    
    // State check
    if (scheme.state !== "ALL" && scheme.state !== profile.state) {
      continue; // Not eligible
    }
    
    // Gender check
    if (scheme.targetGender !== "ANY" && scheme.targetGender !== profile.gender) {
      continue; // Not eligible
    }
    
    // Disability check
    if (scheme.disabilityRequired === true && profile.disability !== true) {
      continue; // Not eligible
    }
    
    // If we got here, the user is eligible
    const reason = generateEligibilityReason(profile, scheme);
    matches.push({ scheme, reason });
  }
  
  return matches;
};

// Save matches to in-memory DB
const saveMatches = async (userId, profileId, matches) => {
  const savedMatches = [];
  
  for (const match of matches) {
    const newMatch = {
      id: inMemoryDB.generateId(),
      userId,
      profileId,
      schemeId: match.scheme.id,
      matchedAt: new Date().toISOString(),
      reason: match.reason
    };
    
    inMemoryDB.matches.push(newMatch);
    savedMatches.push(newMatch);
  }
  
  return savedMatches;
};

// Placeholder for Raindrop SmartInference integration
const callRaindropSmartInference = async (profile, schemes) => {
  /*
   * TODO: Integrate with Raindrop SmartInference API
   * This is where we'll plug in the AI matching logic later
   * 
   * Expected integration:
   * 1. Send profile and schemes data to Raindrop API
   * 2. Receive AI-powered matching results
   * 3. Return formatted results
   * 
   * For now, we're using local rule-based matching
   */
  return null;
};

module.exports = {
  checkEligibility,
  saveMatches,
  callRaindropSmartInference
};