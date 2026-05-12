"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">About</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-light leading-relaxed text-balance">
              <span className="text-gradient">I&apos;m a Flutter Developer</span> passionate about creating 
              beautiful, functional mobile applications that deliver exceptional user experiences.
            </p>
            
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              With expertise in Flutter and Dart, I specialize in building cross-platform mobile applications 
              that are both visually stunning and performant. I believe in clean code, intuitive design, 
              and creating apps that users love to interact with.
            </p>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              My approach combines technical excellence with creative problem-solving, ensuring every 
              project I work on meets the highest standards of quality and user satisfaction.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
