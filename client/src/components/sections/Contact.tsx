import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { containerVariants, itemVariants, blobVariants } from '@/utils/animationVariants'


const Contact = () => {
  const [copiedField, setCopiedField] = useState('')

  const contactInfo = {
    name : "Kongphob Kongsan",
    education: "Bachelor of School of Information Technology, KMUTT, King Mongkut's University of Technology Thonburi",
    email : "kongphob.kong.work@gmail.com",
    instagram: "https://www.instagram.com/kp.sax/",
    githubUrl: "https://github.com/Derlariel",
    linkedinUrl: "https://www.linkedin.com/in/kongphob-kongsan-819749330/"
  }

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(''), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const contactItems = [
    {
      id: 'name',
      label: 'Full Name',
      value: contactInfo.name,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      copyable: true
    },
    {
      id: 'education',
      label: 'Education',
      value: contactInfo.education,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      copyable: false
    },
    {
      id: 'email',
      label: 'Email',
      value: contactInfo.email,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      copyable: true,
      link: `mailto:${contactInfo.email}`
    },
    {
        id: 'instagram',
        label: 'Instagram',
        value: contactInfo.instagram,
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  <path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.95.24 2.405.402.58.203.995.446 1.43.881.436.436.678.85.881 1.43.162.456.346 1.235.402 2.405.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.95-.402 2.405a3.933 3.933 0 01-.881 1.43 3.933 3.933 0 01-1.43.881c-.456.162-1.235.346-2.405.402-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.95-.24-2.405-.402a3.933 3.933 0 01-1.43-.881 3.933 3.933 0 01-.881-1.43c-.162-.456-.346-1.235-.402-2.405C2.212 15.784 2.2 15.4 2.2 12s.012-3.584.07-4.85c.056-1.17.24-1.95.402-2.405a3.933 3.933 0 01.881-1.43 3.933 3.933 0 011.43-.881c.456-.162 1.235-.346 2.405-.402C8.416 2.212 8.8 2.2 12 2.2zm0-2.2C8.735 0 8.332.014 7.052.072 5.77.13 4.637.327 3.68.73a6.119 6.119 0 00-2.448 1.635A6.119 6.119 0 00.73 4.812C.327 5.77.13 6.903.072 8.184.014 9.464 0 9.867 0 13.133v1.734c0 3.266.014 3.669.072 4.949.058 1.281.255 2.414.658 3.372a6.119 6.119 0 001.635 2.448 6.119 6.119 0 002.448 1.635c.958.403 2.09.6 3.372.658 1.28.058 1.683.072 4.949.072s3.669-.014 4.949-.072c1.281-.058 2.414-.255 3.372-.658a6.119 6.119 0 002.448-1.635 6.119 6.119 0 001.635-2.448c.403-.958.6-2.09.658-3.372.058-1.28.072-1.683.072-4.949V13.133c0-3.266-.014-3.669-.072-4.949-.058-1.281-.255-2.414-.658-3.372a6.119 6.119 0 00-1.635-2.448A6.119 6.119 0 0020.32.73C19.362.327 18.23.13 16.948.072 15.668.014 15.265 0 12 0zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.163a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.844a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
</svg>
        ),
      copyable: true,
      link: contactInfo.instagram
    },
    {
      id: 'github',
      label: 'GitHub',
      value: contactInfo.githubUrl,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      copyable: true,
      link: contactInfo.githubUrl
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: contactInfo.linkedinUrl,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      copyable: true,
      link: contactInfo.linkedinUrl
    }
  ]

  return (
    <section id='contact' className='relative flex items-center justify-center min-h-screen text-white 
    overflow-hidden bg-gray-950 p-12'>
      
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

      {/* Main Content */}
      <motion.div 
        className='relative z-10 max-w-4xl mx-auto p-8'
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Header */}
        <motion.div className='text-center mb-12' variants={itemVariants}>
          <motion.h2 
            className='text-4xl lg:text-6xl font-bold mb-4'
            variants={itemVariants}
          >
            Get In{' '}
            <span className='bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400'>
              Touch
            </span>
          </motion.h2>
          <motion.p 
            className='text-xl text-gray-300 max-w-2xl mx-auto'
            variants={itemVariants}
          >
            Let's connect and discuss opportunities, collaborations, or just have a chat about technology!
          </motion.p>
        </motion.div>

        {/* Contact Cards Grid */}
        <motion.div 
          className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-12'
          variants={containerVariants}
        >
          {contactItems.map((item, index) => (
            <motion.div
              key={item.id}
              className='group relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300'
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              {/* Animated border gradient */}
              <motion.div
                className='absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300'
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                style={{
                  backgroundSize: '200% 200%',
                }}
              />

              <div className='relative z-10'>
                <div className='flex items-start justify-between mb-4'>
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-purple-600/20 rounded-lg text-purple-400'>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>{item.label}</h3>
                      <p className='text-sm text-gray-400'>Contact Information</p>
                    </div>
                  </div>
                  
                  {/* Copy button */}
                  {item.copyable && (
                    <motion.button
                      onClick={() => copyToClipboard(item.value, item.id)}
                      className='p-2 text-gray-400 hover:text-purple-400 transition-colors'
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title='Copy to clipboard'
                    >
                      {copiedField === item.id ? (
                        <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                    </motion.button>
                  )}
                </div>

                <div className='space-y-2'>
                  <p className='text-gray-200 font-medium break-all'>{item.value}</p>
                  
                  {/* Action button */}
                  {item.link && (
                    <motion.a
                      href={item.link}
                      target={item.id === 'email' ? '_self' : '_blank'}
                      rel={item.id !== 'email' ? 'noopener noreferrer' : undefined}
                      className='inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors'
                      whileHover={{ x: 5 }}
                    >
                      {item.id === 'email' ? 'Send Email' : `Visit ${item.label}`}  
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </motion.a>
                  )}
                </div>

                {/* Copied notification */}
                {copiedField === item.id && (
                  <motion.div
                    className='absolute -top-4 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full'
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                  >
                    Copied!
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className='text-center'
          variants={itemVariants}
        >
          <motion.p 
            className='text-gray-300 mb-6'
            variants={itemVariants}
          >
            Ready to start a conversation? I'd love to hear from you!
          </motion.p>
          
          <motion.a
            href={`mailto:${contactInfo.email}`}
            className='inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-2xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300'
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0px 20px 40px rgba(147, 51, 234, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            variants={itemVariants}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send me an Email
            <motion.div
              className='w-2 h-2 bg-white rounded-full'
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.a>
        </motion.div>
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

export default Contact