"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, Linkedin, Mail, ArrowUpRight, Send, MapPin, Clock } from "lucide-react"
import Link from "next/link"

const contactLinks = [
  {
    title: "Email",
    value: "norankhaled1132004@gmail.com",
    href: "mailto:norankhaled1132004@gmail.com",
    icon: Mail,
    description: "Send me an email",
    gradient: "from-purple-600 to-violet-500",
  },
  {
    title: "LinkedIn",
    value: "Noran Khaled",
    href: "https://www.linkedin.com/in/noran-khaled-422422341",
    icon: Linkedin,
    description: "Connect professionally",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    title: "GitHub",
    value: "norankhaled1132004-art",
    href: "https://github.com/norankhaled1132004-art",
    icon: Github,
    description: "View my code",
    gradient: "from-gray-500 to-gray-400",
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(139,92,246,0.15),transparent)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              className="inline-block text-sm text-purple-400 tracking-widest uppercase mb-4"
            >
              Get In Touch
            </motion.span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
              <span className="text-gradient-premium">{"Let's work together"}</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {"I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision."}
            </p>
          </div>

          {/* Premium CTA Area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-16"
          >
            <div className="glass-premium rounded-3xl p-8 sm:p-12 gradient-border text-center relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 left-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-violet-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-purple-400" />
                    <span>Available Worldwide</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span>Quick Response Time</span>
                  </div>
                </div>
                
                <Link
                  href="mailto:norankhaled1132004@gmail.com"
                  className="inline-flex items-center gap-3 px-10 py-5 btn-premium text-white font-medium rounded-full text-lg group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Start a Conversation</span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactLinks.map((contact, index) => (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <Link
                  href={contact.href}
                  target={contact.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={contact.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group block h-full glass-premium rounded-2xl p-6 sm:p-8 transition-all duration-400 hover:neon-glow-subtle gradient-border-static"
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${contact.gradient} p-[1px] mb-6`}>
                    <div className="w-full h-full rounded-2xl bg-background/90 flex items-center justify-center backdrop-blur">
                      <contact.icon className="w-6 h-6 text-foreground" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-1">{contact.description}</p>
                    <h3 className="text-lg font-medium group-hover:text-gradient-purple transition-all duration-300">
                      {contact.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate max-w-[180px]">{contact.value}</p>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
