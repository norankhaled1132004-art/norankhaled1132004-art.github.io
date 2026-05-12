"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.15),transparent)]" />
      
      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/10 to-violet-600/5 rounded-full blur-3xl orb" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-violet-600/10 to-purple-600/5 rounded-full blur-3xl orb-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Premium Profile Photo with Animated Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 mx-auto">
            {/* Rotating Gradient Ring */}
            <div className="absolute inset-0 rounded-full ring-rotate">
              <div className="w-full h-full rounded-full bg-gradient-conic from-purple-500 via-violet-500 to-purple-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
            </div>
            
            {/* Pulsing Glow Ring */}
            <div className="absolute inset-2 rounded-full photo-ring" />
            
            {/* Photo Container */}
            <div className="absolute inset-3 rounded-full overflow-hidden shadow-2xl shadow-purple-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-violet-500/20 z-10 mix-blend-overlay" />
              <Image
                src="/profile.jpg"
                alt="Noran Khaled - Flutter Developer"
                fill
                className="object-cover object-top scale-105"
                priority
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
              className="absolute -bottom-2 -right-2 sm:bottom-0 sm:right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-premium text-xs font-medium"
            >
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span className="text-gradient-purple">Available</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Premium Name with Luxurious Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extralight tracking-tight">
            <span className="text-gradient-premium">Noran Khaled</span>
          </h1>
        </motion.div>

        {/* Premium Title with Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <p className="text-lg sm:text-xl lg:text-2xl font-light">
            <span className="text-muted-foreground">Flutter Developer</span>
            <span className="mx-3 text-purple-500/50">|</span>
            <span className="text-gradient-purple">Mobile App Developer</span>
          </p>
        </motion.div>

        {/* Premium Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base sm:text-lg lg:text-xl text-muted-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed font-light text-balance"
        >
          Crafting elegant, scalable, high-performance mobile applications with exceptional user experiences.
        </motion.p>

        {/* Premium CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-14"
        >
          <Link
            href="#contact"
            className="group relative flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 btn-premium text-white font-medium rounded-full overflow-hidden"
          >
            <span className="relative z-10">Hire Me</span>
            <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="#"
            className="group flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-5 btn-glass rounded-full font-medium transition-all duration-300"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span>Download CV</span>
          </Link>
        </motion.div>

        {/* Premium Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-4 sm:gap-6"
        >
          {[
            { href: "https://github.com/norankhaled1132004-art", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/noran-khaled-422422341", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:norankhaled1132004@gmail.com", icon: Mail, label: "Email" },
          ].map((social, index) => (
            <motion.div
              key={social.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1, type: "spring", stiffness: 200 }}
            >
              <Link
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="group relative p-4 glass-premium rounded-2xl transition-all duration-300 hover:neon-glow-subtle flex items-center justify-center"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground group-hover:text-purple-400 transition-colors duration-300" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Premium Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/60 tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border border-purple-500/30 flex items-start justify-center p-2 glass">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-purple-400 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
