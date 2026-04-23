"use client"

import { Compass, Rocket, Eye } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useMemo } from "react"
import { useLanguage } from "@/lib/language-context"

export function VisionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, language } = useLanguage()
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10])

  const values = useMemo(() => [
    { title: t("vision.value1"), description: t("vision.value1") },
    { title: t("vision.value2"), description: t("vision.value2") },
    { title: t("vision.value3"), description: t("vision.value3") },
    { title: t("vision.value4"), description: t("vision.value4") }
  ], [language, t])

  return (
    <section id="vision" ref={ref} className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Animated Background Pattern */}
      <motion.div 
        style={{ rotate }}
        className="absolute inset-0 opacity-[0.02]"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-6">
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            {t("vision.badge")}
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground font-medium tracking-tight mb-6">
            <span className="text-balance">{t("vision.title")}</span>
          </h2>
        </motion.div>

        {/* Vision & Mission Cards with 3D Effect */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, x: -80, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ 
              scale: 1.02, 
              rotateY: 5,
              rotateX: -3,
              boxShadow: "0 50px 100px -20px rgba(0,0,0,0.3)"
            }}
            style={{ transformStyle: "preserve-3d", y: y1 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-[oklch(0.22_0.05_255)] rounded-3xl" />
            <div className="relative p-10 lg:p-12 text-white" style={{ transform: "translateZ(30px)" }}>
              <div className="flex items-center gap-4 mb-6">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center"
                >
                  <Eye className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-semibold">{t("vision.vision.title")}</h3>
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                {t("vision.vision.desc")}
              </p>
              <div className="flex items-center gap-2 text-white/80 font-medium">
                <Compass className="w-5 h-5" />
                <span>{t("vision.value1")}</span>
              </div>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, x: 80, rotateY: 15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ 
              scale: 1.02, 
              rotateY: -5,
              rotateX: -3,
              boxShadow: "0 50px 100px -20px rgba(0,0,0,0.15)"
            }}
            style={{ transformStyle: "preserve-3d", y: y2 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-card border-2 border-border rounded-3xl" />
            <div className="relative p-10 lg:p-12" style={{ transform: "translateZ(30px)" }}>
              <div className="flex items-center gap-4 mb-6">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center"
                >
                  <Rocket className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-foreground">{t("vision.mission.title")}</h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {t("vision.mission.desc")}
              </p>
              <div className="flex items-center gap-2 text-primary font-medium">
                <Rocket className="w-5 h-5" />
                <span>{t("vision.value4")}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values with 3D Hover */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                rotateY: 8,
                rotateX: -5,
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="p-6 rounded-2xl bg-secondary/50 border border-transparent hover:border-border transition-colors cursor-pointer"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <span className="text-primary font-semibold">0{index + 1}</span>
              </motion.div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
