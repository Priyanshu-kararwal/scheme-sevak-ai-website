"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Tractor, Users, Heart, Briefcase, Building2 } from "lucide-react"

const categories = [
  {
    icon: GraduationCap,
    title: "Students",
    description: "Scholarships, education loans, skill development programs",
    count: "150+",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Tractor,
    title: "Farmers",
    description: "Crop insurance, subsidies, equipment grants, MSP schemes",
    count: "120+",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Users,
    title: "Women",
    description: "Maternity benefits, entrepreneurship grants, safety schemes",
    count: "80+",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Heart,
    title: "Senior Citizens",
    description: "Pension schemes, healthcare, travel concessions",
    count: "60+",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Briefcase,
    title: "Entrepreneurs",
    description: "Startup funding, MSME loans, tax benefits",
    count: "45+",
    gradient: "from-purple-500 to-violet-500",
  },
  {
    icon: Building2,
    title: "NGOs & Social Workers",
    description: "CSR funding, welfare grants, community programs",
    count: "30+",
    gradient: "from-indigo-500 to-blue-500",
  },
]

export function WhoItHelps() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="who-it-helps" className="py-24 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            For Everyone
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Who It <span className="gradient-text">Helps</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Government schemes for every citizen, no matter who you are
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="glass rounded-3xl p-6 h-full transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/20">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <category.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <span className="text-2xl font-bold gradient-text">{category.count}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{category.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
