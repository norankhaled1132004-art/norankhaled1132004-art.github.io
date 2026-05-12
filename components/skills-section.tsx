"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Smartphone, Code2, Flame, GitBranch, Palette } from "lucide-react"

const skills = [
  {
    name: "Flutter",
    description: "Cross-platform mobile development",
    level: 95,
    icon: Smartphone,
    color: "from-blue-500 to-cyan-400",
  },
  {
    name: "Dart",
    description: "Primary programming language",
    level: 90,
    icon: Code2,
    color: "from-purple-500 to-violet-400",
  },
  {
    name: "Firebase",
    description: "Backend & real-time database",
    level: 85,
    icon: Flame,
    color: "from-orange-500 to-amber-400",
  },
  {
    name: "GitHub",
    description: "Version control & collaboration",
    level: 88,
    icon: GitBranch,
    color: "from-gray-400 to-gray-300",
  },
  {
    name: "UI/UX",
    description: "Interface & experience design",
    level: 82,
    icon: Palette,
    color: "from-pink-500 to-rose-400",
  },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(139,92,246,0.08),transparent)]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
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
              Expertise
            </motion.span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-4">
              <span className="text-gradient-premium">Skills & Technologies</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Mastering the tools and technologies that bring mobile applications to life
            </p>
          </div>

          {/* Premium Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="skill-card glass-premium rounded-2xl p-6 sm:p-8 gradient-border-static group"
              >
                {/* Icon Container */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} p-[1px] mb-6`}>
                  <div className="w-full h-full rounded-xl bg-background/90 flex items-center justify-center backdrop-blur">
                    <skill.icon className="w-6 h-6 text-foreground" />
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-medium mb-2 group-hover:text-gradient-purple transition-all duration-300">
                  {skill.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {skill.description}
                </p>
                
                {/* Premium Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Proficiency</span>
                    <span className="text-purple-400 font-medium">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Call to Action Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: skills.length * 0.1 }}
              className="sm:col-span-2 lg:col-span-1 glass-premium rounded-2xl p-6 sm:p-8 gradient-border flex flex-col items-center justify-center text-center min-h-[200px]"
            >
              <div className="text-4xl mb-4">&#128640;</div>
              <h3 className="text-xl font-medium mb-2 text-gradient-premium">Always Learning</h3>
              <p className="text-sm text-muted-foreground">
                Continuously expanding my skillset with emerging technologies
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
