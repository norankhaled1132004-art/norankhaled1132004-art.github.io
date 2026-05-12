"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Sparkles, Zap } from "lucide-react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const highlights = [
    { icon: Code2, label: "Clean Code", value: "Advocate" },
    { icon: Sparkles, label: "UI Design", value: "Passionate" },
    { icon: Zap, label: "Performance", value: "Focused" },
  ]

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_0%_50%,rgba(139,92,246,0.08),transparent)]" />
      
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
              About Me
            </motion.span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light">
              <span className="text-gradient-premium">The Story Behind the Code</span>
            </h2>
          </div>

          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-premium rounded-3xl p-8 sm:p-12 gradient-border-static mb-12"
          >
            <div className="space-y-6">
              <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-balance">
                <span className="text-gradient-premium">{"I'm a Flutter Developer"}</span>{" "}
                passionate about creating beautiful, functional mobile applications that deliver exceptional user experiences.
              </p>
              
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                With expertise in Flutter and Dart, I specialize in building cross-platform mobile applications 
                that are both visually stunning and performant. I believe in clean code, intuitive design, 
                and creating apps that users love to interact with.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                My approach combines technical excellence with creative problem-solving, ensuring every 
                project I work on meets the highest standards of quality and user satisfaction.
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-premium rounded-2xl p-6 text-center group hover:neon-glow-subtle transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                  <item.icon className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                <p className="text-lg font-medium text-gradient-purple">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
