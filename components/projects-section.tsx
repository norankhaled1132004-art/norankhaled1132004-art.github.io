"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, ExternalLink, Smartphone, Car, Star } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Habit App",
    description: "A modern Flutter mobile application for habit tracking with clean UI and user-friendly experience. Track your daily habits, set goals, and build better routines with intelligent reminders.",
    github: "https://github.com/norankhaled1132004-art/habbitapp",
    tags: ["Flutter", "Dart", "State Management", "Local Storage"],
    icon: Smartphone,
    featured: true,
    gradient: "from-purple-600 to-violet-500",
  },
  {
    title: "LivoCar",
    description: "A Flutter mobile application for car-related services with elegant UI and smooth experience. Browse vehicles, book services, and manage your car needs seamlessly with an intuitive interface.",
    github: "https://github.com/norankhaled1132004-art/LivoCar",
    tags: ["Flutter", "Dart", "Firebase", "API Integration"],
    icon: Car,
    featured: true,
    gradient: "from-blue-600 to-cyan-500",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(139,92,246,0.1),transparent)]" />
      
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
              Portfolio
            </motion.span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-4">
              <span className="text-gradient-premium">Featured Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Crafted with precision, designed for impact
            </p>
          </div>

          {/* Premium Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="project-card group relative"
              >
                <div className="h-full glass-premium rounded-3xl overflow-hidden gradient-border">
                  {/* Project Header with Gradient */}
                  <div className={`relative h-32 sm:h-40 bg-gradient-to-br ${project.gradient} p-6 sm:p-8`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.2 + 0.3 }}
                        className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium"
                      >
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </motion.div>
                    )}
                    
                    {/* Project Icon */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                      <project.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                  </div>
                  
                  {/* Project Content */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl sm:text-3xl font-medium group-hover:text-gradient-purple transition-all duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl glass hover:neon-glow-subtle transition-all duration-300 group/link"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-5 h-5 text-muted-foreground group-hover/link:text-purple-400 transition-colors" />
                        </Link>
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl glass hover:neon-glow-subtle transition-all duration-300 group/link"
                          aria-label={`View ${project.title} demo`}
                        >
                          <ExternalLink className="w-5 h-5 text-muted-foreground group-hover/link:text-purple-400 transition-colors" />
                        </Link>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs font-medium bg-purple-500/10 text-purple-300 rounded-lg border border-purple-500/20 hover:border-purple-500/40 hover:bg-purple-500/20 transition-all duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Link
              href="https://github.com/norankhaled1132004-art"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 btn-glass rounded-full text-sm font-medium group"
            >
              <Github className="w-4 h-4" />
              <span>View all projects on GitHub</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
