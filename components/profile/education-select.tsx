"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const educationLevels = [
  { value: "none", label: "No Formal Education" },
  { value: "primary", label: "Primary School (1-5)" },
  { value: "middle", label: "Middle School (6-8)" },
  { value: "secondary", label: "High School (9-10)" },
  { value: "higher-secondary", label: "Higher Secondary (11-12)" },
  { value: "diploma", label: "Diploma / ITI" },
  { value: "graduate", label: "Graduate" },
  { value: "post-graduate", label: "Post Graduate" },
  { value: "doctorate", label: "Doctorate / PhD" },
]

interface EducationSelectProps {
  value: string
  onValueChange: (value: string) => void
}

export function EducationSelect({ value, onValueChange }: EducationSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full h-12 rounded-xl bg-secondary/50 border-border">
        <SelectValue placeholder="Select education level..." />
      </SelectTrigger>
      <SelectContent>
        {educationLevels.map((level) => (
          <SelectItem key={level.value} value={level.value}>
            {level.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
