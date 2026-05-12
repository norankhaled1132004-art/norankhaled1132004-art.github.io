"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Cinematic Background - Multiple Layered Gradients */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_-30%,rgba(139,92,246,0.18),transparent_70%)]" />
        {/* Secondary glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(124,58,237,0.08),transparent_50%)]" />
        {/* Subtle top accent */}
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(167,139,250,0.12),transparent)]" />
      </div>
      
      {/* Animated Floating Orbs */}
      <div className="absolute top-[15%] left-[10%] w-[600px] h-[600px] bg-gradient-to-br from-purple-600/12 via-violet-600/8 to-transparent rounded-full blur-[100px] orb" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-gradient-to-br from-violet-500/10 via-purple-600/6 to-transparent rounded-full blur-[80px] orb-delayed" />
      <div className="absolute top-[40%] left-[60%] w-[400px] h-[400px] bg-gradient-to-br from-purple-400/8 to-transparent rounded-full blur-[60px] floating-slow" />
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.015] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
      
      {/* Premium Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Premium Profile Photo with Animated Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 mx-auto floating">
            {/* Outer Glow Ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-purple-500/20 via-violet-500/10 to-purple-600/20 blur-xl" />
            
            {/* Rotating Gradient Ring */}
            <div className="absolute inset-0 rounded-full ring-rotate">
              <div className="w-full h-full rounded-full bg-gradient-conic from-purple-500 via-violet-400 to-purple-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
            </div>
            
            {/* Pulsing Glow Ring */}
            <div className="absolute inset-1 rounded-full photo-ring" />
            
            {/* Photo Container - Cropped to show face better */}
            <div className="absolute inset-2 rounded-full overflow-hidden shadow-2xl shadow-purple-500/30">
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-white/5 z-10" />
              <Image
                src="/profile.jpg"
                alt="Noran Khaled - Flutter Developer"
                fill
                className="object-cover object-[center_15%] scale-[1.35]"
                priority
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
              className="absolute -bottom-1 -right-1 sm:bottom-1 sm:right-1 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-xl border border-purple-500/30 text-xs font-medium shadow-lg shadow-purple-500/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-foreground/90">Available</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Premium Name with Luxurious Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[-0.02em] leading-none">
            <span className="text-gradient-premium">Noran Khaled</span>
          </h1>
        </motion.div>

        {/* Premium Title with Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-5"
        >
          <p className="text-base sm:text-lg lg:text-xl font-light tracking-wide">
            <span className="text-muted-foreground/90">Flutter Developer</span>
            <span className="mx-3 text-purple-500/40">|</span>
            <span className="text-gradient-purple">Mobile App Developer</span>
          </p>
        </motion.div>

        {/* Premium Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm sm:text-base lg:text-lg text-muted-foreground/70 max-w-lg mx-auto mb-10 leading-relaxed font-light text-balance"
        >
          Crafting elegant, scalable, high-performance mobile applications with exceptional user experiences.
        </motion.p>

        {/* Premium CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="#contact"
            className="group relative flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 btn-premium text-white text-sm font-medium rounded-full overflow-hidden"
          >
            <span className="relative z-10">Hire Me</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="#"
            className="group flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 btn-glass rounded-full text-sm font-medium transition-all duration-300"
          >
            <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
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
