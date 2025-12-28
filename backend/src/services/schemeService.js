const inMemoryDB = require("../utils/inMemoryDB");

const createScheme = async (data) => {
  const scheme = {
    id: inMemoryDB.generateId(),
    name: data.name,
    shortName: data.shortName || null,
    state: data.state,
    category: data.category,
    minAge: data.minAge || null,
    maxAge: data.maxAge || null,
    minIncome: data.minIncome || null,
    maxIncome: data.maxIncome || null,
    targetGender: data.targetGender || "ANY",
    disabilityRequired: data.disabilityRequired || null,
    description: data.description,
    benefits: data.benefits,
    documentsRequired: data.documentsRequired || [],
    applicationUrl: data.applicationUrl,
    isActive: data.isActive !== undefined ? data.isActive : true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  inMemoryDB.schemes.push(scheme);
  return scheme;
};

const updateScheme = async (id, data) => {
  const index = inMemoryDB.schemes.findIndex(s => s.id === id);
  
  if (index === -1) {
    return null;
  }
  
  const updatedScheme = {
    ...inMemoryDB.schemes[index],
    ...data,
    id: inMemoryDB.schemes[index].id, // Preserve ID
    updatedAt: new Date().toISOString()
  };
  
  inMemoryDB.schemes[index] = updatedScheme;
  return updatedScheme;
};

const deleteScheme = async (id) => {
  const index = inMemoryDB.schemes.findIndex(s => s.id === id);
  
  if (index === -1) {
    return null;
  }
  
  // Soft delete - set isActive to false
  const deletedScheme = { ...inMemoryDB.schemes[index] };
  inMemoryDB.schemes[index].isActive = false;
  inMemoryDB.schemes[index].updatedAt = new Date().toISOString();
  
  return deletedScheme;
};

const listSchemes = async (filters = {}) => {
  let schemes = inMemoryDB.schemes.filter(scheme => scheme.isActive !== false);
  
  if (filters.state) {
    schemes = schemes.filter(scheme => 
      scheme.state === filters.state || scheme.state === "ALL"
    );
  }
  
  if (filters.category) {
    schemes = schemes.filter(scheme => scheme.category === filters.category);
  }
  
  if (filters.activeOnly === false) {
    // Include inactive schemes
    schemes = inMemoryDB.schemes;
  }
  
  return schemes;
};

const getSchemeById = async (id) => {
  return inMemoryDB.schemes.find(scheme => scheme.id === id && scheme.isActive !== false) || null;
};

module.exports = {
  createScheme,
  updateScheme,
  deleteScheme,
  listSchemes,
  getSchemeById
};