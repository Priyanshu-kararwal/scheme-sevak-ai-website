import { ResultsDashboard } from "@/components/results/results-dashboard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Your Eligible Schemes – SchemeSevak AI",
  description: "View all government schemes you are eligible for based on your profile",
}

export default function ResultsPage() {
  return <ResultsDashboard />
}
