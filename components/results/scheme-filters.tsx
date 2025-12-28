"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

interface Filters {
  category: string
  state: string
  applicationType: string
}

interface SchemeFiltersProps {
  filters: Filters
  setFilters: (filters: Filters) => void
  language: "en" | "hi"
}

export function SchemeFilters({ filters, setFilters, language }: SchemeFiltersProps) {
  const resetFilters = () => {
    setFilters({
      category: "all",
      state: "all",
      applicationType: "all",
    })
  }

  const categories = [
    { value: "all", labelEn: "All Categories", labelHi: "सभी श्रेणियां" },
    { value: "education", labelEn: "Education", labelHi: "शिक्षा" },
    { value: "agriculture", labelEn: "Agriculture", labelHi: "कृषि" },
    { value: "women", labelEn: "Women & Child", labelHi: "महिला एवं बाल" },
    { value: "health", labelEn: "Health", labelHi: "स्वास्थ्य" },
    { value: "employment", labelEn: "Employment", labelHi: "रोजगार" },
    { value: "housing", labelEn: "Housing", labelHi: "आवास" },
  ]

  const states = [
    { value: "all", label: "All States" },
    { value: "Central", label: "Central Schemes" },
    { value: "Maharashtra", label: "Maharashtra" },
    { value: "Uttar Pradesh", label: "Uttar Pradesh" },
    { value: "Tamil Nadu", label: "Tamil Nadu" },
    { value: "Karnataka", label: "Karnataka" },
  ]

  const applicationTypes = [
    { value: "all", labelEn: "All Types", labelHi: "सभी प्रकार" },
    { value: "online", labelEn: "Online Only", labelHi: "केवल ऑनलाइन" },
    { value: "offline", labelEn: "Offline Only", labelHi: "केवल ऑफलाइन" },
    { value: "both", labelEn: "Online & Offline", labelHi: "ऑनलाइन और ऑफलाइन" },
  ]

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block text-muted-foreground">
            {language === "en" ? "Category" : "श्रेणी"}
          </label>
          <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
            <SelectTrigger className="w-full h-11 rounded-xl bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {language === "en" ? cat.labelEn : cat.labelHi}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block text-muted-foreground">
            {language === "en" ? "State" : "राज्य"}
          </label>
          <Select value={filters.state} onValueChange={(value) => setFilters({ ...filters, state: value })}>
            <SelectTrigger className="w-full h-11 rounded-xl bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {states.map((state) => (
                <SelectItem key={state.value} value={state.value}>
                  {state.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block text-muted-foreground">
            {language === "en" ? "Application Type" : "आवेदन प्रकार"}
          </label>
          <Select
            value={filters.applicationType}
            onValueChange={(value) => setFilters({ ...filters, applicationType: value })}
          >
            <SelectTrigger className="w-full h-11 rounded-xl bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {applicationTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {language === "en" ? type.labelEn : type.labelHi}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end">
          <Button variant="ghost" onClick={resetFilters} className="gap-2 h-11">
            <RotateCcw className="w-4 h-4" />
            {language === "en" ? "Reset" : "रीसेट"}
          </Button>
        </div>
      </div>
    </div>
  )
}
