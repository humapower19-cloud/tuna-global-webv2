"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Globe, Linkedin, Instagram } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/tunaglobaltrade/?viewAsMember=true", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/tunaglobaltrade/", label: "Instagram" }
]

export function Footer() {
  const { t, language } = useLanguage()

  const footerLinks = useMemo(() => ({
    services: [
      { label: t("services.s1.title"), href: "#services" },
      { label: t("services.s2.title"), href: "#services" },
      { label: t("services.s3.title"), href: "#services" }
    ],
    company: [
      { label: t("nav.about"), href: "#about" },
      { label: t("nav.vision"), href: "#vision" },
      { label: t("nav.contact"), href: "#contact" }
    ],
    legal: [
      { label: t("footer.privacy"), href: "#" },
      { label: t("footer.terms"), href: "#" }
    ]
  }), [language, t])

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">Tuna Global Trade</span>
                <span className="text-xs tracking-wide text-white/60">Global Trade & Consulting</span>
              </div>
            </Link>
            <p className="text-white/80 font-medium text-sm italic">
              &ldquo;Connecting Continents Through Trade&rdquo;
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">{t("nav.services")}</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">{t("nav.about")}</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-blue-400">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Tuna Global Trade. {t("footer.rights")}
          </p>
          
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4 text-white/60" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
