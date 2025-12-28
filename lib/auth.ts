export const logout = () => {
  // Clear token from localStorage
  localStorage.removeItem("token")
  localStorage.removeItem("eligibilityResults")
  
  // Redirect to login page
  if (typeof window !== "undefined") {
    window.location.href = "/login"
  }
}