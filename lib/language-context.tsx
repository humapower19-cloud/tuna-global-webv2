"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Language = "tr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  tr: {
    // Header
    "nav.about": "Hakkımızda",
    "nav.services": "Hizmetlerimiz",
    "nav.vision": "Vizyon & Misyon",
    "nav.contact": "İletişim",
    
    // Hero
    "hero.badge.turkey": "Türkiye",
    "hero.badge.usa": "ABD",
    "hero.badge.uae": "BAE",
    "hero.title1": "Connecting Continents",
    "hero.title2": "Through Trade",
    "hero.description": "Türkiye, ABD ve BAE merkezli operasyonel yapımızla küresel ticaret ağınızı güçlendiriyoruz. Uçtan uca tedarik çözümleri ve stratejik danışmanlık hizmetleri sunuyoruz.",
    "hero.cta.contact": "İletişime Geç",
    "hero.cta.services": "Hizmetlerimiz",
    "hero.stats.continents": "Kıtada Operasyon",
    "hero.stats.partners": "Ülkede İş Ortağı",
    "hero.stats.clients": "Mutlu Müşteri",
    
    // About
    "about.badge": "Hakkımızda",
    "about.title": "Küresel Ticarette Güvenilir Ortağınız",
    "about.description": "Tuna Global Trade olarak, uluslararası ticaretin karmaşıklığını sizin için basitleştiriyoruz. Veriye dayalı analizlerimiz ve sektörel deneyimimizle, işletmenizin küresel pazarlarda büyümesini sağlıyoruz.",
    "about.feature1.title": "Veriye Dayalı Analiz",
    "about.feature1.desc": "Pazar trendlerini ve fırsatları gerçek zamanlı verilerle analiz ediyoruz.",
    "about.feature2.title": "Uzman Kadro",
    "about.feature2.desc": "Uluslararası ticaret ve lojistik alanında deneyimli ekibimiz yanınızda.",
    "about.feature3.title": "Stratejik Ortaklık",
    "about.feature3.desc": "İş ortağınız olarak uzun vadeli başarınıza odaklanıyoruz.",
    "about.highlights.h1": "Uçtan Uca Çözümler",
    "about.highlights.h2": "Global Ağ",
    "about.highlights.h3": "7/24 Destek",
    
    // Services
    "services.badge": "Hizmetlerimiz",
    "services.title": "Kapsamlı Ticaret Çözümleri",
    "services.description": "İşletmenizin küresel pazarlarda büyümesi için ihtiyaç duyduğunuz tüm hizmetleri sunuyoruz.",
    "services.s1.title": "Küresel Tedarik Zinciri ve Ticari Eşleştirme",
    "services.s1.desc": "Dünya genelindeki tedarikçi ağımız ile işletmeniz için en uygun ticari ortakları buluyoruz.",
    "services.s1.f1": "Tedarikçi araştırma ve doğrulama",
    "services.s1.f2": "Fiyat müzakere desteği",
    "services.s1.f3": "Kalite kontrol ve denetim",
    "services.s1.f4": "Lojistik koordinasyon",
    "services.s2.title": "İhracat ve İthalat Strateji Danışmanlığı",
    "services.s2.desc": "Uluslararası ticaret süreçlerinizi optimize ediyor, riskleri minimize ediyoruz.",
    "services.s2.f1": "Gümrük ve mevzuat danışmanlığı",
    "services.s2.f2": "Ticaret finansmanı çözümleri",
    "services.s2.f3": "Risk yönetimi",
    "services.s2.f4": "Dokümantasyon desteği",
    "services.s3.title": "Pazar Geliştirme ve Marka Konumlandırma",
    "services.s3.desc": "Yeni pazarlara açılmanız ve markanızı konumlandırmanız için stratejik destek sağlıyoruz.",
    "services.s3.f1": "Pazar araştırması ve analizi",
    "services.s3.f2": "Rekabet analizi",
    "services.s3.f3": "Marka stratejisi geliştirme",
    "services.s3.f4": "Pazara giriş planlaması",
    
    // Vision
    "vision.badge": "Vizyon & Misyon",
    "vision.title": "Geleceği Şekillendiriyoruz",
    "vision.vision.title": "Vizyonumuz",
    "vision.vision.desc": "Küresel ticarette sürdürülebilir büyümeyi destekleyen, teknoloji odaklı ve güvenilir bir köprü olmak. Kıtaları birbirine bağlayan ticaret ağlarıyla dünya ekonomisine değer katmak.",
    "vision.mission.title": "Misyonumuz",
    "vision.mission.desc": "Müşterilerimize uçtan uca ticaret çözümleri sunarak, uluslararası pazarlarda rekabet güçlerini artırmak. Veriye dayalı stratejiler ve güçlü ortaklıklarla sürdürülebilir başarı sağlamak.",
    "vision.values.title": "Değerlerimiz",
    "vision.value1": "Güvenilirlik",
    "vision.value2": "Yenilikçilik",
    "vision.value3": "Şeffaflık",
    "vision.value4": "Sürdürülebilirlik",
    
    // Contact
    "contact.badge": "İletişim",
    "contact.title": "Bizimle İletişime Geçin",
    "contact.description": "Küresel ticaret hedeflerinizi gerçekleştirmek için buradayız. Size nasıl yardımcı olabileceğimizi konuşalım.",
    "contact.form.name": "Adınız Soyadınız",
    "contact.form.email": "E-posta Adresiniz",
    "contact.form.company": "Şirket Adı",
    "contact.form.message": "Mesajınız",
    "contact.form.submit": "Mesaj Gönder",
    "contact.offices": "Ofislerimiz",
    "contact.email.title": "E-posta",
    "contact.hours.title": "Çalışma Saatleri",
    "contact.hours.weekday": "Pazartesi - Cuma",
    "contact.hours.weekend": "Hafta Sonu",
    "contact.hours.closed": "Kapalı",
    
    // Footer
    "footer.rights": "Tüm hakları saklıdır.",
    "footer.privacy": "Gizlilik Politikası",
    "footer.terms": "Kullanım Koşulları",
  },
  en: {
    // Header
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.vision": "Vision & Mission",
    "nav.contact": "Contact",
    
    // Hero
    "hero.badge.turkey": "Turkey",
    "hero.badge.usa": "USA",
    "hero.badge.uae": "UAE",
    "hero.title1": "Connecting Continents",
    "hero.title2": "Through Trade",
    "hero.description": "We strengthen your global trade network with our operational structure based in Turkey, USA, and UAE. We provide end-to-end supply solutions and strategic consulting services.",
    "hero.cta.contact": "Contact Us",
    "hero.cta.services": "Our Services",
    "hero.stats.continents": "Continents Operation",
    "hero.stats.partners": "Partner Countries",
    "hero.stats.clients": "Happy Clients",
    
    // About
    "about.badge": "About Us",
    "about.title": "Your Trusted Partner in Global Trade",
    "about.description": "At Tuna Global Trade, we simplify the complexity of international trade for you. With our data-driven analysis and industry experience, we enable your business to grow in global markets.",
    "about.feature1.title": "Data-Driven Analysis",
    "about.feature1.desc": "We analyze market trends and opportunities with real-time data.",
    "about.feature2.title": "Expert Team",
    "about.feature2.desc": "Our experienced team in international trade and logistics is by your side.",
    "about.feature3.title": "Strategic Partnership",
    "about.feature3.desc": "As your business partner, we focus on your long-term success.",
    "about.highlights.h1": "End-to-End Solutions",
    "about.highlights.h2": "Global Network",
    "about.highlights.h3": "24/7 Support",
    
    // Services
    "services.badge": "Our Services",
    "services.title": "Comprehensive Trade Solutions",
    "services.description": "We provide all the services you need for your business to grow in global markets.",
    "services.s1.title": "Global Supply Chain and Trade Matching",
    "services.s1.desc": "We find the most suitable trade partners for your business through our worldwide supplier network.",
    "services.s1.f1": "Supplier research and verification",
    "services.s1.f2": "Price negotiation support",
    "services.s1.f3": "Quality control and inspection",
    "services.s1.f4": "Logistics coordination",
    "services.s2.title": "Export and Import Strategy Consulting",
    "services.s2.desc": "We optimize your international trade processes and minimize risks.",
    "services.s2.f1": "Customs and regulatory consulting",
    "services.s2.f2": "Trade finance solutions",
    "services.s2.f3": "Risk management",
    "services.s2.f4": "Documentation support",
    "services.s3.title": "Market Development and Brand Positioning",
    "services.s3.desc": "We provide strategic support for entering new markets and positioning your brand.",
    "services.s3.f1": "Market research and analysis",
    "services.s3.f2": "Competitive analysis",
    "services.s3.f3": "Brand strategy development",
    "services.s3.f4": "Market entry planning",
    
    // Vision
    "vision.badge": "Vision & Mission",
    "vision.title": "Shaping the Future",
    "vision.vision.title": "Our Vision",
    "vision.vision.desc": "To be a technology-focused and reliable bridge supporting sustainable growth in global trade. To add value to the world economy with trade networks connecting continents.",
    "vision.mission.title": "Our Mission",
    "vision.mission.desc": "To increase our customers' competitiveness in international markets by providing end-to-end trade solutions. To ensure sustainable success with data-driven strategies and strong partnerships.",
    "vision.values.title": "Our Values",
    "vision.value1": "Reliability",
    "vision.value2": "Innovation",
    "vision.value3": "Transparency",
    "vision.value4": "Sustainability",
    
    // Contact
    "contact.badge": "Contact",
    "contact.title": "Get in Touch With Us",
    "contact.description": "We are here to help you achieve your global trade goals. Let's discuss how we can assist you.",
    "contact.form.name": "Your Full Name",
    "contact.form.email": "Your Email Address",
    "contact.form.company": "Company Name",
    "contact.form.message": "Your Message",
    "contact.form.submit": "Send Message",
    "contact.offices": "Our Offices",
    "contact.email.title": "Email",
    "contact.hours.title": "Working Hours",
    "contact.hours.weekday": "Monday - Friday",
    "contact.hours.weekend": "Weekend",
    "contact.hours.closed": "Closed",
    
    // Footer
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("tr")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.tr] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
