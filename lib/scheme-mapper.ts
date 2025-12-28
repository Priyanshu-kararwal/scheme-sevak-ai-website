import type { Scheme } from "@/lib/schemes-data"

// Map backend scheme to frontend scheme structure
export const mapBackendSchemeToFrontend = (backendScheme: any): Scheme => {
  return {
    id: backendScheme.id,
    name: backendScheme.name,
    nameHi: backendScheme.name, // For now, using English name for Hindi as well
    description: backendScheme.description,
    descriptionHi: backendScheme.description, // For now, using English description for Hindi as well
    category: backendScheme.category,
    state: backendScheme.state,
    benefitAmount: backendScheme.benefits || "See details",
    eligibility: "See details",
    documents: Array.isArray(backendScheme.documents_required) 
      ? backendScheme.documents_required 
      : typeof backendScheme.documents_required === "string"
      ? JSON.parse(backendScheme.documents_required)
      : [],
    applicationType: "online", // Default value
    officialLink: backendScheme.application_url || "#"
  }
}