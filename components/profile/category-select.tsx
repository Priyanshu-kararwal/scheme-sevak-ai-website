"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const categories = [
  { value: "general", label: "General" },
  { value: "obc", label: "OBC (Other Backward Class)" },
  { value: "sc", label: "SC (Scheduled Caste)" },
  { value: "st", label: "ST (Scheduled Tribe)" },
  { value: "ews", label: "EWS (Economically Weaker Section)" },
]

interface CategorySelectProps {
  value: string
  onValueChange: (value: string) => void
}

export function CategorySelect({ value, onValueChange }: CategorySelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full h-12 rounded-xl bg-secondary/50 border-border">
        <SelectValue placeholder="Select category..." />
      </SelectTrigger>
      <SelectContent>
        {categories.map((cat) => (
          <SelectItem key={cat.value} value={cat.value}>
            {cat.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
