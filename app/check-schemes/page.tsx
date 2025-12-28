import { ProfileForm } from "@/components/profile/profile-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Find Your Schemes – SchemeSevak AI",
  description: "Enter your details to discover government schemes you are eligible for",
}

export default function CheckSchemesPage() {
  return <ProfileForm />
}
