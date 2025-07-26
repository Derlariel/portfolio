import React from 'react'
import { motion } from 'framer-motion'
import kongphobImage from '@/assets/kongphob.png'

const PersonalInformation = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  }

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100
      }
    }
  }

  const blobVariants = {
    animate: {
      scale: [1, 1.2, 1],
      x: [0, 30, 0],
      y: [0, -20, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    }
  }

  return (
    <section id='about' className='relative flex items-center justify-center min-h-screen text-white 
    overflow-hidden bg-gray-950'>
      
      {/* Animated gradient background */}
      <motion.div 
        className='absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-violet-900'
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        style={{
          backgroundSize: '200% 200%',
        }}
      />
      
      {/* Animated background blobs */}
      <div className='absolute inset-0'>
        <motion.div 
          className='absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30'
          variants={blobVariants}
          animate="animate"
        />
        <motion.div 
          className='absolute top-40 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-30'
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 2 }}
        />
        <motion.div 
          className='absolute -bottom-8 left-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-30'
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 4 }}
        />
      </div>

      <motion.div 
        className='relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 xl:gap-20 p-8 max-w-7xl mx-auto'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Image container with effects */}
        <motion.div 
          className='relative group flex-shrink-0'
          variants={imageVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Animated gradient border */}
          <motion.div 
            className='absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl opacity-75 blur-sm group-hover:opacity-100'
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            style={{
              backgroundSize: '200% 200%',
            }}
          />
          <div className='relative'>
            <motion.img 
              src={kongphobImage} 
              alt="Kongphob Kongsan" 
              className='w-72 h-92 lg:w-96 lg:h-96 xl:w-[30rem] xl:h-[40rem] object-cover rounded-2xl shadow-2xl'
              whileHover={{ 
                filter: "brightness(1.1)",
                transition: { duration: 0.3 }
              }}
            />
            {/* Floating particles around image */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className='absolute w-2 h-2 bg-purple-400 rounded-full'
                style={{
                  top: `${20 + i * 30}%`,
                  left: '-10px',
                }}
                animate={{
                  y: [-20, 20, -20],
                  x: [-10, 10, -10],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Text content */}
        <div className='flex flex-col items-start justify-center max-w-2xl'>
          <motion.div className='space-y-2' variants={itemVariants}>
            <motion.p 
              className='text-purple-300 text-sm font-semibold tracking-wider uppercase'
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              Web Developer
            </motion.p>
            <motion.h2 
              className='text-4xl lg:text-6xl font-bold'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Hi, I'm{' '}
              <motion.span
                className='bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400'
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                style={{
                  backgroundSize: '200% 200%',
                  display: 'inline-block'
                }}
              >
                Kongphob Kongsan
              </motion.span>
            </motion.h2>
          </motion.div>
          
          <motion.p 
            className='mt-6 text-lg lg:text-xl text-gray-200 leading-relaxed'
            variants={itemVariants}
          >
            I have a strong interest in web development, and I'm currently focusing on gaining experience in frontend development. This website serves as a personal portfolio where I showcase information about myself, including my education, work experience, and skills — both those I've already acquired and those I'm currently learning.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className='flex flex-wrap gap-4 mt-8'
            variants={itemVariants}
          >
            <motion.button 
              className='px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-lg'
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(147, 51, 234, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              View My Work
            </motion.button>
            <motion.button 
              className='px-6 py-3 border-2 border-purple-400 text-purple-300 font-semibold rounded-lg relative overflow-hidden group'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.span 
                className='absolute inset-0 bg-purple-400'
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ type: "tween", duration: 0.3 }}
              />
              <span className='relative z-10 group-hover:text-white transition-colors duration-300'>
                Contact Me
              </span>
            </motion.button>
          </motion.div>

          {/* Animated typing indicator */}
          <motion.div 
            className='flex gap-1 mt-6'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className='w-2 h-2 bg-purple-400 rounded-full'
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        className='absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent'
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1 }}
      />
    </section>
  )
}

export default PersonalInformation