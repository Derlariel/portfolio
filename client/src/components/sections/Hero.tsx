import React, { useEffect, useRef } from 'react'
import TypeWriter from '@/utils/typeWriter'
import { motion } from 'framer-motion'
import arrowDown from '@/assets/arrow-down.gif'
const Hero = () => {
  const typeRef = useRef<HTMLDivElement>(null)
  const typeWriterInstance = useRef<TypeWriter | null>(null)

  useEffect(() => {
    if (typeRef.current && !typeWriterInstance.current) {
      typeWriterInstance.current = new TypeWriter(typeRef.current, 'Hello, I am a Student at SIT KMUTT.', 100)
    }
  }, [])

  return (
    <div className="text-white text-6xl font-semibold">
      <motion.div 
      animate={{ opacity: 1 }}
       initial={{ opacity: 0 }}
       transition={{ duration: 2.5, ease: 'easeInOut'}}
        ref={typeRef}
      ></motion.div>
      <div>
        <img src={arrowDown} alt="" />
      </div>
    </div>
  )
}

export default Hero
