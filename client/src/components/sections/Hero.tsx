import React, { useEffect, useRef, useState } from "react";
import TypeWriter from "@/utils/typeWriter";
import { motion } from "framer-motion";
import arrowDown from "@/assets/arrow-down.gif";

const Hero = () => {
  const typeRef = useRef<HTMLDivElement>(null);
  const typeWriterInstance = useRef<TypeWriter | null>(null);
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    if (typeRef.current && !typeWriterInstance.current) {
      typeWriterInstance.current = new TypeWriter(
        typeRef.current,
        "Hello, I am a Student at SIT KMUTT.",
        100,
        () => setShowArrow(true)
      );
    }
  }, []);

  return (
    <div className="text-white text-6xl font-semibold">
      <motion.div
        animate={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
        ref={typeRef}
      ></motion.div>
      {showArrow && (
        <motion.div
          animate={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ repeat: Infinity, duration: 3 , ease: "easeInOut" }}
          className="flex justify-center items-center"
        >
          <img src={arrowDown} alt="Scroll down" className="" />
        </motion.div>
      )}
    </div>
  );
};

export default Hero;
