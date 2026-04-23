"use client"

import { CheckCircle2, BarChart3, Users, Handshake } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useMemo } from "react"
import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, language } = useLanguage()
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50])

  const features = useMemo(() => [
    {
      icon: BarChart3,
      title: t("about.feature1.title"),
      description: t("about.feature1.desc")
    },
    {
      icon: Users,
      title: t("about.feature2.title"),
      description: t("about.feature2.desc")
    },
    {
      icon: Handshake,
      title: t("about.feature3.title"),
      description: t("about.feature3.desc")
    }
  ], [language, t])

  const highlights = useMemo(() => [
    t("about.highlights.h1"),
    t("about.highlights.h2"),
    t("about.highlights.h3")
  ], [language, t])

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content with Parallax */}
          <motion.div style={{ y: y2 }}>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              {t("about.badge")}
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground font-medium tracking-tight mb-6"
            >
              <span className="text-balance">{t("about.title")}</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg leading-relaxed mb-8"
            >
              {t("about.description")}
            </motion.p>

            {/* Highlights with Staggered Animation */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className="flex items-center gap-3 cursor-default"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Features with 3D Cards */}
          <motion.div style={{ y: y1 }} className="space-y-6">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: 50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ 
                  scale: 1.02, 
                  rotateY: 5,
                  rotateX: -2,
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)"
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="p-6 rounded-2xl bg-card border border-border transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start gap-5">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors"
                  >
                    <feature.icon className="w-7 h-7 text-primary group-hover:text-primary/80 transition-colors" />
                  </motion.div>
                  <div style={{ transform: "translateZ(20px)" }}>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
