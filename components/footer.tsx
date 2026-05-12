"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { href: "https://github.com/norankhaled1132004-art", icon: Github, label: "GitHub" },
    { href: "https://www.linkedin.com/in/noran-khaled-422422341", icon: Linkedin, label: "LinkedIn" },
    { href: "mailto:norankhaled1132004@gmail.com", icon: Mail, label: "Email" },
  ]

  return (
    <footer ref={ref} className="relative py-16 px-4 sm:px-6 lg:px-8">
      {/* Top Border Gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_50%_100%,rgba(139,92,246,0.08),transparent)]" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="text-2xl font-semibold text-gradient-premium">NK</span>
            <span className="text-2xl font-light text-purple-400">.</span>
          </Link>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="p-3 rounded-xl glass hover:glass-premium hover:neon-glow-subtle transition-all duration-300 group"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-purple-400 transition-colors" />
              </Link>
            ))}
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-8">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-foreground hover:text-gradient-purple transition-all duration-300"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <div className="flex flex-col items-center gap-2 pt-8 border-t border-purple-500/10 w-full max-w-md">
            <p className="text-sm text-muted-foreground text-center flex items-center gap-1.5">
              Crafted with <Heart className="w-3.5 h-3.5 text-purple-400 fill-purple-400" /> by Noran Khaled
            </p>
            <p className="text-xs text-muted-foreground/60">
              © {currentYear} All rights reserved.
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
