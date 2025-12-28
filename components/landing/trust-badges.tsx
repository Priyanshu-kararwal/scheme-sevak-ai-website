"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Shield, Lock, Award, BadgeCheck } from "lucide-react"

const badges = [
  {
    icon: Shield,
    title: "Government Verified",
    description: "All scheme data sourced from official portals",
  },
  {
    icon: Lock,
    title: "100% Secure",
    description: "Your data is encrypted and never shared",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for digital innovation in governance",
  },
  {
    icon: BadgeCheck,
    title: "NGO Partnered",
    description: "Trusted by 50+ grassroots organizations",
  },
]

export function TrustBadges() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Trust & Security
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Why Citizens <span className="gradient-text">Trust Us</span>
          </h2>
        </motion.div>

        {/* Badges Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl glass mx-auto mb-4 flex items-center justify-center"
                whileHover={{ rotate: 10 }}
              >
                <badge.icon className="w-8 h-8 text-primary" />
              </motion.div>
              <h3 className="text-lg font-bold mb-2">{badge.title}</h3>
              <p className="text-muted-foreground text-sm">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
