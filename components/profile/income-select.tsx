"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const incomeRanges = [
  { value: "0-1", label: "Below ₹1 Lakh" },
  { value: "1-2.5", label: "₹1 - 2.5 Lakhs" },
  { value: "2.5-5", label: "₹2.5 - 5 Lakhs" },
  { value: "5-8", label: "₹5 - 8 Lakhs" },
  { value: "8-12", label: "₹8 - 12 Lakhs" },
  { value: "12-20", label: "₹12 - 20 Lakhs" },
  { value: "20+", label: "Above ₹20 Lakhs" },
]

interface IncomeSelectProps {
  value: string
  onValueChange: (value: string) => void
}

export function IncomeSelect({ value, onValueChange }: IncomeSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full h-12 rounded-xl bg-secondary/50 border-border">
        <SelectValue placeholder="Select income range..." />
      </SelectTrigger>
      <SelectContent>
        {incomeRanges.map((range) => (
          <SelectItem key={range.value} value={range.value}>
            {range.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
