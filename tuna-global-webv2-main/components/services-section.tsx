"use client"

import { Globe, LineChart, Target } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useMemo } from "react"
import { useLanguage } from "@/lib/language-context"

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, language } = useLanguage()
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  const services = useMemo(() => [
    {
      icon: Globe,
      title: t("services.s1.title"),
      description: t("services.s1.desc"),
      features: [
        t("services.s1.f1"),
        t("services.s1.f2"),
        t("services.s1.f3"),
        t("services.s1.f4")
      ],
      color: "from-primary/10 to-primary/5"
    },
    {
      icon: LineChart,
      title: t("services.s2.title"),
      description: t("services.s2.desc"),
      features: [
        t("services.s2.f1"),
        t("services.s2.f2"),
        t("services.s2.f3"),
        t("services.s2.f4")
      ],
      color: "from-primary/20 to-primary/10"
    },
    {
      icon: Target,
      title: t("services.s3.title"),
      description: t("services.s3.desc"),
      features: [
        t("services.s3.f1"),
        t("services.s3.f2"),
        t("services.s3.f3"),
        t("services.s3.f4")
      ],
      color: "from-primary/15 to-primary/5"
    }
  ], [language, t])

  return (
    <section id="services" ref={ref} className="py-24 lg:py-32 bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-primary text-sm font-medium mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            {t("services.badge")}
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground font-medium tracking-tight mb-6">
            <span className="text-balance">{t("services.title")}</span>
          </h2>
          
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t("services.description")}
          </p>
        </motion.div>

        {/* Services Grid with 3D Cards */}
        <motion.div style={{ y }} className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 80, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ 
                y: -15,
                rotateY: 8,
                rotateX: -5,
                scale: 1.02,
                boxShadow: "0 40px 60px -20px rgba(0,0,0,0.2)"
              }}
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              className="group bg-card rounded-2xl border border-border overflow-hidden transition-all duration-500 cursor-pointer"
            >
              {/* Gradient Header with Animation */}
              <motion.div 
                className={`h-2 bg-gradient-to-r ${service.color}`}
                whileHover={{ height: 4 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="p-8" style={{ transform: "translateZ(30px)" }}>
                {/* Icon with Rotation */}
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors"
                >
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary/80 transition-colors" />
                </motion.div>
                
                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-4 leading-tight">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Features with Stagger */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.5 + idx * 0.1 }}
                      className="flex items-center gap-3 text-sm text-foreground"
                    >
                      <motion.span 
                        whileHover={{ scale: 1.5 }}
                        className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" 
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
