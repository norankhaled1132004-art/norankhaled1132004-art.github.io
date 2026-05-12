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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="group relative"
              >
                {/* Outer glow on hover */}
                <div className="absolute -inset-1 bg-gradient-to-br from-purple-600/20 via-violet-500/10 to-purple-600/20 rounded-[28px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative h-full bg-gradient-to-br from-[rgba(20,15,35,0.9)] to-[rgba(15,10,25,0.95)] rounded-3xl overflow-hidden border border-purple-500/10 group-hover:border-purple-500/30 transition-all duration-500">
                  {/* Subtle inner gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Project Header with Premium Gradient */}
                  <div className={`relative h-36 sm:h-44 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                    {/* Multiple layered effects */}
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[rgba(15,10,25,1)] to-transparent" />
                    
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.2 + 0.3 }}
                        className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-medium border border-white/20"
                      >
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </motion.div>
                    )}
                    
                    {/* Project Icon - Floating */}
                    <div className="absolute bottom-4 left-6 sm:left-8 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-300">
                      <project.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                  
                  {/* Project Content */}
                  <div className="relative p-6 sm:p-8 pt-4 sm:pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl sm:text-2xl font-medium text-foreground group-hover:text-gradient-purple transition-all duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/30 transition-all duration-300 group/link"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4 text-muted-foreground group-hover/link:text-purple-400 transition-colors" />
                        </Link>
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/30 transition-all duration-300 group/link"
                          aria-label={`View ${project.title} demo`}
                        >
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover/link:text-purple-400 transition-colors" />
                        </Link>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground/80 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>
                    
                    {/* Tags - More Premium */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-medium bg-purple-500/8 text-purple-300/90 rounded-md border border-purple-500/15 hover:border-purple-500/30 hover:bg-purple-500/15 transition-all duration-300"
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
