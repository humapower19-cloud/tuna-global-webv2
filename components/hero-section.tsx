"use client"

import { ArrowRight, Globe2, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useMemo } from "react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { t, language } = useLanguage()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const stats = useMemo(() => [
    { icon: Globe2, value: "3", label: t("hero.stats.continents"), delay: 0.1 },
    { icon: TrendingUp, value: "50+", label: t("hero.stats.partners"), delay: 0.2 },
    { icon: Users, value: "15", label: t("hero.stats.clients"), delay: 0.3 }
  ], [language, t])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        {/* Hero Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8344449-uhd_3840_2160_30fps-LuR2g2KaxvHONaj6C4736IHMlP28hU.mov" 
            type="video/mp4" 
          />
        </video>
        
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90" />
        
        {/* Subtle Animated Overlay */}
        <motion.div 
          animate={{ 
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"
        />
      </motion.div>

      {/* Content with Scale Effect */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
      >
        <div className="text-center">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
          >
            <span className="flex items-center gap-2 text-white/90 text-sm font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              {t("hero.badge.turkey")}
            </span>
            <span className="text-white/50">•</span>
            <span className="text-white/90 text-sm font-medium">{t("hero.badge.usa")}</span>
            <span className="text-white/50">•</span>
            <span className="text-white/90 text-sm font-medium">{t("hero.badge.uae")}</span>
          </motion.div>

          {/* Main Heading with 3D Text Effect */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium tracking-tight mb-6"
            style={{ textShadow: "0 4px 30px rgba(0,0,0,0.3)" }}
          >
            <span className="block text-balance">{t("hero.title1")}</span>
            <span className="block text-white/80 mt-2">{t("hero.title2")}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg sm:text-xl text-white/70 leading-relaxed mb-10"
          >
            {t("hero.description")}
          </motion.p>

          {/* CTA Buttons with Hover 3D Effect */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5 }}
              whileTap={{ scale: 0.98 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Button 
                size="lg" 
                asChild
                className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-base font-medium group shadow-2xl"
              >
                <a href="#services">
                  {t("hero.cta.services")}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5 }}
              whileTap={{ scale: 0.98 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Button 
                size="lg" 
                variant="outline" 
                asChild
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-base font-medium bg-transparent backdrop-blur-sm"
              >
                <a href="#contact">
                  {t("hero.cta.contact")}
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats with 3D Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto perspective-1000">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: 0.8 + stat.delay }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 10,
                  rotateX: -5,
                  z: 50
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="flex flex-col items-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 cursor-pointer hover:bg-white/10 transition-colors shadow-xl"
              >
                <stat.icon className="w-8 h-8 text-white/80 mb-3" />
                <span className="text-3xl font-semibold text-white mb-1">{stat.value}</span>
                <span className="text-white/60 text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator with Animation */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs uppercase tracking-widest">Keşfet</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/50 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
