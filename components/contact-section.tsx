"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

const FORMSPREE_ID = "xzdyyppp"

const offices = [
  {
    city: "New York, USA",
    address: "4 Atlantic Place, East Northport",
    addressLine2: "NY 11731, New York / USA",
    phone: "+1 (631) 263-8007",
    timezone: "EST (UTC-5)"
  },
  {
    city: "Çorum, Türkiye",
    address: "Mevkii Org. San. Tesis Cad. Teknokent, Pınarçay OSB",
    addressLine2: "No:7 / 1, 19040 Çorum Merkez/Çorum",
    phone: "+90 542 182 19 19",
    timezone: "TRT (UTC+3)"
  }
]

export function ContactSection() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          message: formData.message,
          _subject: language === "tr" ? "Yeni İletişim Formu - Tuna Global Trade" : "New Contact Form - Tuna Global Trade"
        })
      })
      
      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ name: "", company: "", email: "", message: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-gradient-to-b from-secondary/30 to-background overflow-hidden">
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
            {t("contact.badge")}
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground font-medium tracking-tight mb-6">
            <span className="text-balance">{t("contact.title")}</span>
          </h2>
          
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t("contact.description")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form with 3D Effect */}
          <motion.div 
            initial={{ opacity: 0, x: -80, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ 
              rotateY: 3,
              rotateX: -2,
              boxShadow: "0 40px 80px -20px rgba(0,0,0,0.15)"
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="bg-card rounded-3xl border border-border p-8 lg:p-10 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    {t("contact.form.name")}
                  </label>
                  <Input 
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("contact.form.name")}
                    required
                    className="h-12 bg-background border-border transition-shadow focus:shadow-lg"
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <label htmlFor="company" className="text-sm font-medium text-foreground">
                    {t("contact.form.company")}
                  </label>
                  <Input 
                    id="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t("contact.form.company")}
                    className="h-12 bg-background border-border transition-shadow focus:shadow-lg"
                  />
                </motion.div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-2"
              >
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  {t("contact.form.email")}
                </label>
                <Input 
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("contact.form.email")}
                  required
                  className="h-12 bg-background border-border transition-shadow focus:shadow-lg"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="space-y-2"
              >
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  {t("contact.form.message")}
                </label>
                <Textarea 
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("contact.form.message")}
                  rows={5}
                  required
                  className="bg-background border-border resize-none transition-shadow focus:shadow-lg"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 group shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50"
                >
                  {isSubmitting 
                    ? (language === "tr" ? "Gönderiliyor..." : "Sending...")
                    : t("contact.form.submit")
                  }
                  {!isSubmitting && <Send className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
                </Button>
              </motion.div>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm text-center"
                >
                  {language === "tr" 
                    ? "Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız."
                    : "Your message has been sent successfully. We will get back to you soon."
                  }
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center"
                >
                  {language === "tr" 
                    ? "Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin."
                    : "An error occurred while sending your message. Please try again."
                  }
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Office Information */}
          <div className="space-y-8">
            {/* Email Card with 3D */}
            <motion.div 
              initial={{ opacity: 0, x: 80, rotateY: 10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ 
                scale: 1.02,
                rotateY: -5,
                rotateX: 3,
                boxShadow: "0 40px 80px -20px rgba(0,0,0,0.3)"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="bg-gradient-to-br from-primary to-[oklch(0.22_0.05_255)] rounded-3xl p-8 text-white cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center"
                >
                  <Mail className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <p className="text-white/70 text-sm">{t("contact.email.title")}</p>
                  <a 
                    href="mailto:info@tunaglobaltrade.com" 
                    className="text-lg font-medium hover:text-white/80 transition-colors"
                  >
                    info@tunaglobaltrade.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Office Cards with 3D */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">{t("contact.offices")}</h4>
              <div className="space-y-4">
                {offices.map((office, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50, rotateX: -10 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    whileHover={{ 
                      y: -8,
                      rotateY: 5,
                      scale: 1.02,
                      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)"
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="bg-card rounded-2xl border border-border p-6 cursor-pointer"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0"
                      >
                        <MapPin className="w-5 h-5 text-primary" />
                      </motion.div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{office.city}</h4>
                        <p className="text-muted-foreground text-sm">{office.address}</p>
                        <p className="text-muted-foreground text-sm">{office.addressLine2}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-6 ml-14">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-foreground hover:text-primary transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{office.timezone}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Working Hours with 3D */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ 
                scale: 1.02,
                rotateY: -3,
                boxShadow: "0 20px 40px -12px rgba(0,0,0,0.1)"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="bg-secondary/50 rounded-2xl p-6 border border-border cursor-pointer"
            >
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                {t("contact.hours.title")}
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("contact.hours.weekday")}</span>
                  <span className="text-foreground font-medium">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("contact.hours.weekend")}</span>
                  <span className="text-foreground font-medium">{t("contact.hours.closed")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
