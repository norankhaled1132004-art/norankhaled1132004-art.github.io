"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Ultra Premium Cinematic Background */}
      <div className="absolute inset-0">
        {/* Deep base with vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_120%,rgba(88,28,135,0.08),transparent_60%)]" />
        
        {/* Elegant side accents */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(139,92,246,0.06),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_50%,rgba(167,139,250,0.05),transparent_40%)]" />
        
        {/* Subtle center spotlight */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_70%)]" />
      </div>
      
      {/* Floating Ambient Orbs - Softer and more cinematic */}
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-purple-600/[0.07] rounded-full blur-[120px] hero-orb" />
      <div className="absolute bottom-[15%] right-[10%] w-[400px] h-[400px] bg-violet-500/[0.06] rounded-full blur-[100px] hero-orb-delayed" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-500/[0.03] rounded-full blur-[150px] hero-orb-slow" />
      
      {/* Premium subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.012]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
      
      {/* Refined grid - Apple style */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_20%,transparent_70%)]" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Premium Profile Photo - Larger and Better Cropped */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-14"
        >
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 mx-auto hero-float">
            {/* Soft outer glow - multiple layers for premium effect */}
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-purple-500/15 via-violet-400/10 to-purple-600/15 blur-2xl" />
            <div className="absolute -inset-4 rounded-full bg-purple-500/10 blur-xl" />
            
            {/* Elegant rotating border ring */}
            <div className="absolute inset-0 rounded-full hero-ring-rotate">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400/60 via-violet-300/30 to-purple-500/60 p-[1.5px]">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
            </div>
            
            {/* Soft pulsing glow */}
            <div className="absolute inset-1 rounded-full hero-photo-glow" />
            
            {/* Photo container - optimized crop for face visibility */}
            <div className="absolute inset-[6px] rounded-full overflow-hidden shadow-2xl shadow-purple-500/25">
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/30 via-transparent to-white/[0.03] z-10 pointer-events-none" />
              <Image
                src="/profile.jpg"
                alt="Noran Khaled - Flutter Developer"
                fill
                className="object-cover object-[center_18%] scale-[1.4]"
                priority
              />
            </div>
            
            {/* Premium floating status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6, type: "spring", stiffness: 200 }}
              className="absolute -bottom-1 right-2 sm:bottom-2 sm:right-4 flex items-center gap-2 px-3.5 py-2 rounded-full bg-background/95 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-foreground/80">Available for work</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Premium Typography - Refined hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-[-0.03em] leading-[1.1]">
            <span className="hero-text-gradient">Noran Khaled</span>
          </h1>
        </motion.div>

        {/* Role with elegant separator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mb-6"
        >
          <p className="text-base sm:text-lg lg:text-xl font-light tracking-wide flex items-center justify-center gap-3 flex-wrap">
            <span className="text-foreground/70">Flutter Developer</span>
            <span className="w-1 h-1 rounded-full bg-purple-400/50" />
            <span className="text-gradient-purple">Mobile App Specialist</span>
          </p>
        </motion.div>

        {/* Description - Better readability */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="text-sm sm:text-base lg:text-lg text-foreground/50 max-w-md mx-auto mb-10 sm:mb-12 leading-relaxed font-light"
        >
          Crafting elegant, high-performance mobile applications with exceptional attention to detail and user experience.
        </motion.p>

        {/* Premium CTA Buttons - Refined styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-14"
        >
          <Link
            href="#contact"
            className="group relative flex items-center gap-2.5 px-8 py-4 hero-btn-primary text-white text-sm font-medium rounded-full overflow-hidden"
          >
            <span className="relative z-10">Hire Me</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="#"
            className="group flex items-center gap-2.5 px-8 py-4 hero-btn-secondary rounded-full text-sm font-medium"
          >
            <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
            <span>Download CV</span>
          </Link>
        </motion.div>

        {/* Social Links - Cleaner styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex items-center justify-center gap-3 sm:gap-4"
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
              transition={{ delay: 0.9 + index * 0.08, type: "spring", stiffness: 250 }}
            >
              <Link
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-purple-500/30 hover:bg-purple-500/[0.08] transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-foreground/50 group-hover:text-purple-400 transition-colors duration-300" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] text-foreground/30 tracking-[0.2em] uppercase font-light">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [0.8, 0.2, 0.8] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1 bg-purple-400/60 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
