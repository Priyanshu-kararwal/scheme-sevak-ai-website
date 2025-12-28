"use client"

import { motion } from "framer-motion"
import { Bookmark, ExternalLink, Share2, Users, Wallet, FileText, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Scheme } from "@/lib/schemes-data"

interface SchemeCardProps {
  scheme: Scheme
  language: "en" | "hi"
  isSaved: boolean
  onSave: () => void
  onSelect: () => void
  isSelected: boolean
}

export function SchemeCard({ scheme, language, isSaved, onSave, onSelect, isSelected }: SchemeCardProps) {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: scheme.name,
        text: scheme.description,
        url: scheme.officialLink,
      })
    } else {
      navigator.clipboard.writeText(scheme.officialLink)
    }
  }

  const categoryColors: Record<string, string> = {
    education: "from-blue-500 to-cyan-500",
    agriculture: "from-green-500 to-emerald-500",
    women: "from-pink-500 to-rose-500",
    health: "from-red-500 to-orange-500",
    employment: "from-purple-500 to-violet-500",
    housing: "from-amber-500 to-yellow-500",
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`glass rounded-2xl overflow-hidden transition-all cursor-pointer ${
        isSelected ? "ring-2 ring-primary shadow-lg" : "hover:shadow-xl"
      }`}
      onClick={onSelect}
    >
      {/* Card Header */}
      <div className={`h-2 bg-gradient-to-r ${categoryColors[scheme.category] || "from-gray-500 to-gray-600"}`} />

      <div className="p-5">
        {/* Category & State Tags */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium capitalize">
            {scheme.category}
          </span>
          <span className="px-2 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium">
            {scheme.state}
          </span>
          {scheme.applicationType === "online" && (
            <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
              {language === "en" ? "Online" : "ऑनलाइन"}
            </span>
          )}
        </div>

        {/* Scheme Name */}
        <h3 className="text-lg font-bold mb-2 line-clamp-2">{language === "en" ? scheme.name : scheme.nameHi}</h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {language === "en" ? scheme.description : scheme.descriptionHi}
        </p>

        {/* Key Info */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Wallet className="w-4 h-4 text-accent" />
            <span className="font-semibold">{scheme.benefitAmount}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{scheme.eligibility}</span>
          </div>
        </div>

        {/* Documents Required */}
        <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
          <FileText className="w-4 h-4 mt-0.5 shrink-0" />
          <span className="line-clamp-1">{scheme.documents.join(", ")}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full gradient-primary text-white border-0 gap-2">
              {language === "en" ? "Apply Now" : "अभी आवेदन करें"}
              <ExternalLink className="w-4 h-4" />
            </Button>
          </a>
          <Button
            variant="outline"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              onSave()
            }}
            className={`shrink-0 bg-transparent ${isSaved ? "text-primary border-primary" : ""}`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              handleShare()
            }}
            className="shrink-0 bg-transparent"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>

        {/* View Details Hint */}
        <div className="flex items-center justify-center gap-1 mt-4 text-xs text-muted-foreground">
          <span>{language === "en" ? "Click for AI explanation" : "AI व्याख्या के लिए क्लिक करें"}</span>
          <ChevronRight className="w-3 h-3" />
        </div>
      </div>
    </motion.div>
  )
}
