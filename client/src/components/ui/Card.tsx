import React, { useState, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Skills from '../sections/Skills'

const Card = ({ 
  title = "Project Title",
  description = "A brief description of your amazing project that showcases your skills and creativity.",
  image = "/api/placeholder/400/250",
  technologies = ["React", "JavaScript", "CSS"],
  githubUrl = "#",
  liveUrl = "#",
  status = "completed", // completed, in-progress, coming-soon
  featured = false,
  skillLevel = "intermediate" ,// beginner, intermediate, advanced,
  type = "project",
  showActions = true, // show GitHub/Live buttons
  enableHover = true, // enable hover effects
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleMouseEnter = useCallback(() => setIsHovered(true), [])
  const handleMouseLeave = useCallback(() => enableHover && setIsHovered(true), [enableHover])
  const handleImageLoad = useCallback(() => setImageLoaded(true), [])

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: prefersReducedMotion ? 0 : 50,
      scale: prefersReducedMotion ? 1 : 0.9 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: prefersReducedMotion ? 0.3 : undefined
      }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  }

 

  const getSkillLevelColor = (level) => {
    switch (level) {
      case 'beginner' : return 'bg-green-500'
      case 'intermediate' : return 'bg-yellow-500'
      case 'advanced' : return 'bg-red-500'
      case 'expert' : return 'bg-purple-500'
      default: return 'bg-gray-500' 
    }
  }

  const getSkillLevelText = (level) => {
    switch (level) {
      case 'beginner': return 'Beginner'
      case 'intermediate': return 'Intermediate'
      case 'advanced': return 'Advanced'
      case 'expert': return 'Expert'
      default: return 'Unknown'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500'
      case 'in-progress': return 'bg-yellow-500'
      case 'coming-soon': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed'
      case 'in-progress': return 'In Progress'
      case 'coming-soon': return 'Coming Soon'
      default: return 'Unknown'
    }
  }

  return (
    <motion.div
      className={`group relative w-full max-w-sm mx-auto ${featured ? 'lg:max-w-md' : ''}`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? {} : { 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
    >
      {/* Featured badge */}
      {featured && (
        <motion.div
          className="absolute -top-3 -right-3 z-20 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
          initial={{ scale: 0, rotate: -12 }}
          animate={{ scale: 1, rotate: -12 }}
          transition={{ delay: 0.5, type: "spring", damping: 15 }}
        >
          ⭐ Featured
        </motion.div>
      )}

      {/* Main card container */}
      <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 shadow-2xl">
        
        {/* Animated border gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm"
          animate={!prefersReducedMotion && isHovered ? {
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          } : {}}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          style={{
            backgroundSize: '200% 200%',
          }}
        />

        {/* Inner card content */}
        <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-700/30 overflow-hidden">
          
          {/* Image container */}
          <div className="relative h-48 lg:h-52 overflow-hidden bg-gray-800">
            {/* Image loading skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-800 animate-pulse" />
            )}
            
            <motion.img
              src={image}
              alt={`${title} project screenshot`}
              className="w-full h-full object-cover"
              variants={imageVariants}
              initial="hidden"
              animate={imageLoaded ? "visible" : "hidden"}
              onLoad={handleImageLoad}
              loading="lazy"
            />

            {/* Status badge */}
            <div className="absolute top-3 left-3 z-10">
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm bg-black/30 border border-white/20`}>
                <span className={`w-2 h-2 rounded-full ${
                  type === 'skill' ? getSkillLevelColor(skillLevel) : getStatusColor(status)
                } animate-pulse`} />
                {type === 'skill' ? getSkillLevelText(skillLevel) : getStatusText(status)}
              </div>
            </div>

            {/* Hover overlay with action buttons */}
            {showActions && type === 'project' && (
              <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-4"
              variants={overlayVariants}
              initial="hidden"
              animate={isHovered ? "visible" : "hidden"}
            >
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/80 text-white rounded-lg hover:bg-gray-700/80 transition-colors backdrop-blur-sm border border-gray-600/50"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                aria-label={`View ${title} source code on GitHub`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Code
              </motion.a>
              
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all backdrop-blur-sm shadow-lg"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                aria-label={`View ${title} live demo`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live
              </motion.a>
            </motion.div>
            )}
            
            {/* Floating particles on hover */}
            {!prefersReducedMotion && isHovered && [...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + i * 10}%`,
                }}
                animate={{
                  y: [-10, -30, -10],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          {/* Card content */}
          <div className="p-6 space-y-4">
            {/* Title */}
            <motion.h3 
              className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300"
              layout
            >
              {title}
            </motion.h3>

            {/* Description */}
            <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
              {description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                   className={`px-3 py-1 text-xs font-medium rounded-full border transition-all cursor-default ${
                    type === 'skill' 
                      ? 'bg-gray-800 text-blue-300 border-blue-500/30 hover:border-blue-400/50 hover:bg-blue-900/30' 
                      : 'bg-gray-800 text-purple-300 border-purple-500/30 hover:border-purple-400/50 hover:bg-purple-900/30'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            {/* Bottom gradient line */}
            <motion.div
              className="w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={!prefersReducedMotion && isHovered ? {
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              style={{
                backgroundSize: '200% 200%',
              }}
            />
          </div>
        </div>
      </div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={!prefersReducedMotion && isHovered ? {
          scale: [1, 1.05, 1],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
    </motion.div>
  )
}

export default Card