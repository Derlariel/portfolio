import React, { useEffect, useRef, useState } from "react";
import TypeWriter from "@/utils/typeWriter";
import { motion } from "framer-motion";

const Hero = () => {
  const typeRef = useRef<HTMLDivElement>(null);
  const typeWriterInstance = useRef<TypeWriter | null>(null);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    if (typeRef.current && !typeWriterInstance.current) {
      typeWriterInstance.current = new TypeWriter(
        typeRef.current,
        "Hello, I am a Student at SIT KMUTT.",
        90,
        () => setShowArrow(true)
      );
    }
  }, []);

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      {/* Background Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500 rounded-full blur-xl opacity-20"
        animate={floatingAnimation}
        style={{ willChange: "transform, opacity" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500 rounded-full blur-xl opacity-20"
        animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 2 } }}
        style={{ willChange: "transform, opacity" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500 rounded-full blur-lg opacity-10"
        animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 4 } }}
        style={{ willChange: "transform, opacity" }}
      />

      {/* Particles - ลดจาก 20 → 8 */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ y: [-15, -35, -15], opacity: [0, 1, 0] }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        <motion.h3
          className="text-purple-400 text-lg md:text-xl font-semibold tracking-wider uppercase mb-4"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          Welcome to my website
        </motion.h3>

        <motion.div
          ref={typeRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white"
          style={{ textShadow: "0 0 30px rgba(147, 51, 234, 0.5)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />

        {/* Animated line */}
        <motion.div
          className="w-40 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto my-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Scroll Indicator */}
        {showArrow && (
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="cursor-pointer"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          >
            <div className="w-8 h-12 border-2 border-purple-400 rounded-full flex justify-center pt-2 mx-auto">
              <motion.div
                className="w-1 h-3 bg-purple-400 rounded-full"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
            </div>
            <p className="text-purple-400 text-sm mt-2">Scroll down</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Hero;
