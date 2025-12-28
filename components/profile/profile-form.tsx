"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Shield, ArrowRight, ArrowLeft, Loader2, Sparkles, Check } from "lucide-react"
import { StateSelect } from "./state-select"
import { EducationSelect } from "./education-select"
import { IncomeSelect } from "./income-select"
import { CategorySelect } from "./category-select"
import { apiRequest } from "@/lib/api"

interface FormData {
  age: number
  gender: string
  state: string
  education: string
  income: string
  category: string
  hasDisability: boolean
  isMinority: boolean
  isBPL: boolean
}

const initialFormData: FormData = {
  age: 25,
  gender: "",
  state: "",
  education: "",
  income: "",
  category: "",
  hasDisability: false,
  isMinority: false,
  isBPL: false,
}

export function ProfileForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
  const [autoSaved, setAutoSaved] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
    }
  }, [router])

  const totalSteps = 3

  const updateFormData = (key: keyof FormData, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    // Show auto-save animation
    setAutoSaved(true)
    setTimeout(() => setAutoSaved(false), 1500)
  }

  const isStepValid = (stepNum: number) => {
    switch (stepNum) {
      case 1:
        return formData.age > 0 && formData.gender !== ""
      case 2:
        return formData.state !== "" && formData.education !== "" && formData.income !== ""
      case 3:
        return formData.category !== ""
      default:
        return false
    }
  }

  const handleNext = () => {
    if (step < totalSteps && isStepValid(step)) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isStepValid(step)) return

    setIsLoading(true)
    setErrors({})
    
    try {
      // Save profile data
      const profileResponse = await apiRequest("/profile", {
        method: "POST",
        body: JSON.stringify({
          age: formData.age,
          gender: formData.gender,
          state: formData.state,
          education: formData.education,
          incomeRange: formData.income,
          disability: formData.hasDisability,
          preferredLanguage: "en"
        }),
      })

      if (!profileResponse.success) {
        throw new Error(profileResponse.error || "Failed to save profile")
      }

      // Check eligibility
      const eligibilityResponse = await apiRequest("/schemes/check-eligibility", {
        method: "POST",
        body: JSON.stringify({
          useProfile: true
        }),
      })

      if (!eligibilityResponse.success) {
        throw new Error(eligibilityResponse.error || "Failed to check eligibility")
      }

      // Store results in localStorage for the results page
      localStorage.setItem("eligibilityResults", JSON.stringify(eligibilityResponse.data))
      
      router.push("/results")
    } catch (error: any) {
      setErrors({ general: error.message || "An error occurred. Please try again." })
    } finally {
      setIsLoading(false)
    }
  }

  const progressPercentage = (step / totalSteps) * 100

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl hidden sm:block">
              Scheme<span className="gradient-text">Sevak</span>
            </span>
          </Link>

          {/* Progress Indicator */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <span>
                Step {step} of {totalSteps}
              </span>
            </div>
            <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full gradient-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            {/* Auto-save indicator */}
            <AnimatePresence>
              {autoSaved && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex items-center gap-1 text-xs text-accent"
                >
                  <Check className="w-3 h-3" />
                  <span>Saved</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl">
          {/* General Error */}
          {errors.general && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-destructive text-sm p-3 bg-destructive/10 rounded-lg mb-6"
            >
              {errors.general}
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && <Step1 key="step1" formData={formData} updateFormData={updateFormData} />}
              {step === 2 && <Step2 key="step2" formData={formData} updateFormData={updateFormData} />}
              {step === 3 && <Step3 key="step3" formData={formData} updateFormData={updateFormData} />}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-between mt-8"
            >
              <Button type="button" variant="ghost" onClick={handleBack} disabled={step === 1} className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              {step < totalSteps ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={!isStepValid(step)}
                  className="gradient-primary text-white border-0 gap-2 px-8"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={!isStepValid(step) || isLoading}
                  className="gradient-primary text-white border-0 gap-2 px-8 glow-soft"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Finding Schemes...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Find My Schemes
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          </form>
        </div>
      </main>
    </div>
  )
}

// Step 1: Basic Information
function Step1({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (key: keyof FormData, value: string | number | boolean) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl p-6 md:p-10"
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Tell Us About Yourself</h1>
        <p className="text-muted-foreground">Basic information to find relevant schemes</p>
      </div>

      <div className="space-y-8">
        {/* Age Slider */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <Label className="text-base font-medium">Your Age</Label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={120}
                value={formData.age}
                onChange={(e) =>
                  updateFormData("age", Math.min(120, Math.max(1, Number.parseInt(e.target.value) || 1)))
                }
                className="w-16 h-10 text-center text-lg font-bold rounded-xl bg-secondary/50 border border-border focus:border-primary focus:outline-none"
              />
              <span className="text-muted-foreground">years</span>
            </div>
          </div>
          <Slider
            value={[formData.age]}
            onValueChange={([value]) => updateFormData("age", value)}
            min={1}
            max={120}
            step={1}
            className="py-4"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>1</span>
            <span>30</span>
            <span>60</span>
            <span>90</span>
            <span>120</span>
          </div>
        </div>

        {/* Gender Selection */}
        <div>
          <Label className="text-base font-medium mb-4 block">Gender</Label>
          <RadioGroup
            value={formData.gender}
            onValueChange={(value) => updateFormData("gender", value)}
            className="grid grid-cols-3 gap-3"
          >
            {["male", "female", "other"].map((gender) => (
              <Label
                key={gender}
                htmlFor={gender}
                className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  formData.gender === gender
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem value={gender} id={gender} className="sr-only" />
                <span className="font-medium capitalize">{gender}</span>
              </Label>
            ))}
          </RadioGroup>
        </div>
      </div>
    </motion.div>
  )
}

// Step 2: Location & Education
function Step2({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (key: keyof FormData, value: string | number | boolean) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl p-6 md:p-10"
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Location & Education</h1>
        <p className="text-muted-foreground">Helps us find state-specific schemes</p>
      </div>

      <div className="space-y-6">
        {/* State Selection */}
        <div>
          <Label className="text-base font-medium mb-3 block">State / Union Territory</Label>
          <StateSelect value={formData.state} onValueChange={(value) => updateFormData("state", value)} />
        </div>

        {/* Education Selection */}
        <div>
          <Label className="text-base font-medium mb-3 block">Highest Education</Label>
          <EducationSelect value={formData.education} onValueChange={(value) => updateFormData("education", value)} />
        </div>

        {/* Income Selection */}
        <div>
          <Label className="text-base font-medium mb-3 block">Annual Family Income</Label>
          <IncomeSelect value={formData.income} onValueChange={(value) => updateFormData("income", value)} />
        </div>
      </div>
    </motion.div>
  )
}

// Step 3: Additional Details
function Step3({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (key: keyof FormData, value: string | number | boolean) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl p-6 md:p-10"
    >
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Additional Details</h1>
        <p className="text-muted-foreground">Optional details for more accurate matching</p>
      </div>

      <div className="space-y-6">
        {/* Category Selection */}
        <div>
          <Label className="text-base font-medium mb-3 block">Social Category</Label>
          <CategorySelect value={formData.category} onValueChange={(value) => updateFormData("category", value)} />
        </div>

        {/* Toggle Options */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
            <div>
              <Label htmlFor="disability" className="font-medium cursor-pointer">
                Person with Disability
              </Label>
              <p className="text-sm text-muted-foreground">Do you have any physical or mental disability?</p>
            </div>
            <Switch
              id="disability"
              checked={formData.hasDisability}
              onCheckedChange={(checked) => updateFormData("hasDisability", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
            <div>
              <Label htmlFor="minority" className="font-medium cursor-pointer">
                Minority Community
              </Label>
              <p className="text-sm text-muted-foreground">Do you belong to a minority community?</p>
            </div>
            <Switch
              id="minority"
              checked={formData.isMinority}
              onCheckedChange={(checked) => updateFormData("isMinority", checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
            <div>
              <Label htmlFor="bpl" className="font-medium cursor-pointer">
                Below Poverty Line (BPL)
              </Label>
              <p className="text-sm text-muted-foreground">Do you have a BPL card?</p>
            </div>
            <Switch id="bpl" checked={formData.isBPL} onCheckedChange={(checked) => updateFormData("isBPL", checked)} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}