"use client"

import { motion } from "framer-motion"
import { Sparkles, CheckCircle2, FileText, ArrowRight, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Scheme } from "@/lib/schemes-data"

interface AIExplanationPanelProps {
  scheme: Scheme | null
  language: "en" | "hi"
  isMobile?: boolean
}

export function AIExplanationPanel({ scheme, language, isMobile = false }: AIExplanationPanelProps) {
  if (!scheme) {
    return (
      <div className={`glass rounded-2xl p-6 ${isMobile ? "" : "h-[600px]"} flex items-center justify-center`}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-semibold mb-2">{language === "en" ? "AI Explanation" : "AI व्याख्या"}</h3>
          <p className="text-sm text-muted-foreground">
            {language === "en"
              ? "Select a scheme to see detailed AI-powered explanation"
              : "विस्तृत AI व्याख्या देखने के लिए एक योजना चुनें"}
          </p>
        </div>
      </div>
    )
  }

  const eligibilityReasons =
    language === "en"
      ? [
          "Your age matches the scheme requirements",
          "Your income falls within the eligible range",
          "Your state offers this scheme",
          "Your education level qualifies",
        ]
      : [
          "आपकी उम्र योजना की आवश्यकताओं से मेल खाती है",
          "आपकी आय पात्र सीमा में आती है",
          "आपका राज्य यह योजना प्रदान करता है",
          "आपकी शिक्षा का स्तर योग्य है",
        ]

  const applicationSteps =
    language === "en"
      ? [
          "Visit the official portal",
          "Create an account or login",
          "Fill the application form",
          "Upload required documents",
          "Submit and note application ID",
        ]
      : [
          "आधिकारिक पोर्टल पर जाएं",
          "खाता बनाएं या लॉगिन करें",
          "आवेदन पत्र भरें",
          "आवश्यक दस्तावेज़ अपलोड करें",
          "जमा करें और आवेदन आईडी नोट करें",
        ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="gradient-primary p-4">
        <div className="flex items-center gap-2 text-white">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-semibold">{language === "en" ? "AI Explanation" : "AI व्याख्या"}</h3>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Scheme Name */}
        <div>
          <h4 className="font-bold text-lg mb-1">{language === "en" ? scheme.name : scheme.nameHi}</h4>
          <p className="text-sm text-muted-foreground">
            {language === "en" ? scheme.description : scheme.descriptionHi}
          </p>
        </div>

        {/* Why You're Eligible */}
        <div>
          <h5 className="font-semibold mb-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-primary" />
            {language === "en" ? "Why You're Eligible" : "आप क्यों पात्र हैं"}
          </h5>
          <div className="space-y-2">
            {eligibilityReasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Documents Needed */}
        <div>
          <h5 className="font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" />
            {language === "en" ? "Documents Needed" : "आवश्यक दस्तावेज़"}
          </h5>
          <div className="flex flex-wrap gap-2">
            {scheme.documents.map((doc, index) => (
              <span key={index} className="px-3 py-1 rounded-full bg-secondary text-sm">
                {doc}
              </span>
            ))}
          </div>
        </div>

        {/* How to Apply */}
        <div>
          <h5 className="font-semibold mb-3">{language === "en" ? "How to Apply" : "आवेदन कैसे करें"}</h5>
          <div className="space-y-3">
            {applicationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-sm">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Apply Button */}
        <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer">
          <Button className="w-full gradient-primary text-white border-0 gap-2 glow-soft">
            {language === "en" ? "Apply on Official Portal" : "आधिकारिक पोर्टल पर आवेदन करें"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </a>
      </div>
    </motion.div>
  )
}
