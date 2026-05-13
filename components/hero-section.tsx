"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Github, Linkedin, Mail, ArrowRight, ArrowDown } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Premium Cinematic Background */}
      <div className="absolute inset-0">
        {/* Deep ambient gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-30%,rgba(139,92,246,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_80%_60%,rgba(88,28,135,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_10%_80%,rgba(167,139,250,0.08),transparent_50%)]" />
        
        {/* Refined grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black_30%,transparent_80%)]" />
        
        {/* Floating orbs */}
        <div className="absolute top-[5%] right-[10%] w-[600px] h-[600px] bg-purple-600/[0.08] rounded-full blur-[150px] hero-orb" />
        <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] bg-violet-500/[0.06] rounded-full blur-[120px] hero-orb-delayed" />
        <div className="absolute top-[40%] left-[40%] w-[800px] h-[800px] bg-purple-500/[0.03] rounded-full blur-[180px] hero-orb-slow" />
        
        {/* Premium noise texture */}
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
      </div>

      {/* Main Content Container */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 w-full"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Column - Content */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-foreground/70 tracking-wide">Available for opportunities</span>
              </motion.div>

              {/* Main Heading */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mb-6"
              >
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extralight tracking-[-0.04em] leading-[0.95]">
                  <span className="block text-foreground/90">Hi, I&apos;m</span>
                  <span className="block mt-2 hero-text-gradient font-light">Noran Khaled</span>
                </h1>
              </motion.div>

              {/* Role */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mb-8"
              >
                <div className="flex items-center gap-4 justify-center lg:justify-start flex-wrap">
                  <span className="text-lg sm:text-xl lg:text-2xl font-light text-foreground/60">Flutter Developer</span>
                  <span className="w-8 h-[1px] bg-gradient-to-r from-purple-500/50 to-transparent hidden sm:block" />
                  <span className="text-lg sm:text-xl lg:text-2xl font-light text-gradient-purple">Mobile Specialist</span>
                </div>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="text-base sm:text-lg text-foreground/45 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed font-light"
              >
                Crafting elegant, high-performance mobile applications with exceptional attention to detail. Transforming ideas into beautiful digital experiences.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-12"
              >
                <Link
                  href="#contact"
                  className="group relative flex items-center gap-3 px-8 py-4 hero-btn-primary text-white text-sm font-medium rounded-full overflow-hidden w-full sm:w-auto justify-center"
                >
                  <span className="relative z-10">Start a Project</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  href="#projects"
                  className="group flex items-center gap-3 px-8 py-4 hero-btn-secondary rounded-full text-sm font-medium w-full sm:w-auto justify-center"
                >
                  <span>View My Work</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
                </Link>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="flex items-center gap-3 justify-center lg:justify-start"
              >
                <span className="text-xs text-foreground/30 mr-2 tracking-wider uppercase">Connect</span>
                {[
                  { href: "https://github.com/norankhaled1132004-art", icon: Github, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/noran-khaled-422422341", icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:norankhaled1132004@gmail.com", icon: Mail, label: "Email" },
                ].map((social, index) => (
                  <motion.div
                    key={social.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    <Link
                      href={social.href}
                      target={social.href.startsWith("mailto") ? undefined : "_blank"}
                      rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      className="group flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-purple-500/30 hover:bg-purple-500/[0.08] transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-[18px] h-[18px] text-foreground/40 group-hover:text-purple-400 transition-colors duration-300" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Outer glow effects */}
                <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-purple-500/20 via-violet-400/10 to-purple-600/20 blur-3xl hero-orb-slow" />
                <div className="absolute -inset-4 rounded-full bg-purple-500/10 blur-2xl" />
                
                {/* Profile container */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 hero-float">
                  {/* Animated ring */}
                  <div className="absolute inset-0 rounded-full hero-ring-rotate">
                    <svg className="w-full h-full" viewBox="0 0 400 400">
                      <defs>
                        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="rgba(139,92,246,0.8)" />
                          <stop offset="25%" stopColor="rgba(167,139,250,0.4)" />
                          <stop offset="50%" stopColor="rgba(196,181,253,0.1)" />
                          <stop offset="75%" stopColor="rgba(167,139,250,0.4)" />
                          <stop offset="100%" stopColor="rgba(139,92,246,0.8)" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="200"
                        cy="200"
                        r="195"
                        fill="none"
                        stroke="url(#ringGradient)"
                        strokeWidth="2"
                        strokeDasharray="60 20"
                      />
                    </svg>
                  </div>
                  
                  {/* Inner pulsing glow */}
                  <div className="absolute inset-4 rounded-full hero-photo-glow" />
                  
                  {/* Photo container */}
                  <div className="absolute inset-6 rounded-full overflow-hidden shadow-2xl shadow-purple-500/30 border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-white/[0.03] z-10 pointer-events-none" />
                    <Image
                      src="/profile.jpg"
                      alt="Noran Khaled - Flutter Developer"
                      fill
                      className="object-cover object-[center_18%] scale-[1.35]"
                      priority
                    />
                  </div>
                  
                  {/* Decorative elements */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-2"
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-400/60 blur-[2px]" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-violet-400/40 blur-[1px]" />
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-300/50 blur-[1px]" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-violet-300/40 blur-[2px]" />
                  </motion.div>
                  
                  {/* Experience badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.6, type: "spring", stiffness: 180 }}
                    className="absolute -bottom-4 -left-4 sm:bottom-0 sm:left-0 flex items-center gap-3 px-5 py-3 rounded-2xl bg-background/90 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/30"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-500/20">
                      <span className="text-lg font-semibold text-purple-400">3+</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-foreground/80">Years</span>
                      <span className="text-[10px] text-foreground/50">Experience</span>
                    </div>
                  </motion.div>
                  
                  {/* Projects badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.6, type: "spring", stiffness: 180 }}
                    className="absolute -top-4 -right-4 sm:top-4 sm:right-0 flex items-center gap-3 px-5 py-3 rounded-2xl bg-background/90 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/30"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/20">
                      <span className="text-lg font-semibold text-violet-400">15+</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-foreground/80">Projects</span>
                      <span className="text-[10px] text-foreground/50">Completed</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <div className="w-6 h-10 rounded-full border border-white/10 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [0.8, 0.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1.5 bg-purple-400/60 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
