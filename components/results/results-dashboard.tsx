"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Filter, Search, Globe, Bookmark, ArrowLeft, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SchemeCard } from "./scheme-card"
import { SchemeFilters } from "./scheme-filters"
import { AIExplanationPanel } from "./ai-explanation-panel"
import { mapBackendSchemeToFrontend } from "@/lib/scheme-mapper"
import type { Scheme } from "@/lib/schemes-data"

interface EligibilityResult {
  profileUsed: any
  schemes: Array<{
    scheme: any // Backend scheme structure
    reason: string
  }>
}

export function ResultsDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const [savedSchemes, setSavedSchemes] = useState<string[]>([])
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [filters, setFilters] = useState({
    category: "all",
    state: "all",
    applicationType: "all",
  })
  const [eligibilityResults, setEligibilityResults] = useState<EligibilityResult | null>(null)
  const [loading, setLoading] = useState(true)

  // Check if user is authenticated and load results
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      window.location.href = "/login"
      return
    }

    // Load results from localStorage
    const results = localStorage.getItem("eligibilityResults")
    if (results) {
      try {
        const parsedResults = JSON.parse(results)
        setEligibilityResults(parsedResults)
      } catch (e) {
        console.error("Failed to parse eligibility results", e)
      }
    }
    setLoading(false)
  }, [])

  // Extract and map schemes from results
  const mappedSchemes = (eligibilityResults?.schemes?.map(item => mapBackendSchemeToFrontend(item.scheme)) || []) as Scheme[]

  const filteredSchemes = mappedSchemes.filter((scheme) => {
    const matchesSearch =
      scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filters.category === "all" || scheme.category === filters.category
    const matchesState = filters.state === "all" || scheme.state === filters.state || scheme.state === "Central"
    const matchesType = filters.applicationType === "all" || scheme.applicationType === filters.applicationType
    return matchesSearch && matchesCategory && matchesState && matchesType
  })

  const toggleSaveScheme = (schemeId: string) => {
    setSavedSchemes((prev) => (prev.includes(schemeId) ? prev.filter((id) => id !== schemeId) : [...prev, schemeId]))
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <h2 className="text-xl font-semibold">Loading your results...</h2>
          <p className="text-muted-foreground">Finding the best schemes for you</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/check-schemes">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl hidden md:block">
                  Scheme<span className="gradient-text">Sevak</span>
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <Button variant="outline" size="sm" onClick={toggleLanguage} className="gap-2 bg-transparent">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{language === "en" ? "English" : "हिंदी"}</span>
              </Button>

              {/* Saved Schemes */}
              <Link href="/saved">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Bookmark className="w-4 h-4" />
                  <span className="hidden sm:inline">Saved</span>
                  {savedSchemes.length > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {savedSchemes.length}
                    </span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Results Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {language === "en" ? "Your Eligible Schemes" : "आपकी पात्र योजनाएं"}
              </h1>
              <p className="text-muted-foreground">
                {language === "en"
                  ? `Found ${filteredSchemes.length} schemes matching your profile`
                  : `आपकी प्रोफ़ाइल से मेल खाती ${filteredSchemes.length} योजनाएं मिलीं`}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={language === "en" ? "Search schemes..." : "योजनाएं खोजें..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-xl bg-secondary/50"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={`gap-2 h-12 px-6 rounded-xl bg-transparent ${showFilters ? "border-primary" : ""}`}
          >
            <Filter className="w-5 h-5" />
            {language === "en" ? "Filters" : "फ़िल्टर"}
          </Button>
        </motion.div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <SchemeFilters filters={filters} setFilters={setFilters} language={language} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Schemes Grid */}
          <div className="flex-1">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredSchemes.map((scheme, index) => (
                <motion.div
                  key={scheme.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SchemeCard
                    scheme={scheme}
                    language={language}
                    isSaved={savedSchemes.includes(scheme.id)}
                    onSave={() => toggleSaveScheme(scheme.id)}
                    onSelect={() => setSelectedScheme(scheme)}
                    isSelected={selectedScheme?.id === scheme.id}
                  />
                </motion.div>
              ))}
            </div>

            {filteredSchemes.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Search className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {language === "en" ? "No schemes found" : "कोई योजना नहीं मिली"}
                </h3>
                <p className="text-muted-foreground">
                  {language === "en" ? "Try adjusting your search or filters" : "अपनी खोज या फ़िल्टर बदलकर देखें"}
                </p>
              </motion.div>
            )}
          </div>

          {/* AI Explanation Panel (Desktop) */}
          <div className="hidden lg:block w-96 shrink-0">
            <div className="sticky top-28">
              <AIExplanationPanel scheme={selectedScheme} language={language} />
            </div>
          </div>
        </div>
      </div>

      {/* AI Explanation Panel (Mobile) */}
      <AnimatePresence>
        {selectedScheme && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-background border-t border-border rounded-t-3xl max-h-[70vh] overflow-auto"
          >
            <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-background">
              <h3 className="font-semibold">{language === "en" ? "AI Explanation" : "AI व्याख्या"}</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelectedScheme(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-4">
              <AIExplanationPanel scheme={selectedScheme} language={language} isMobile />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}