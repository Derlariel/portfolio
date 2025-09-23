import React from "react";
import { motion } from "framer-motion";
import { floatingAnimation } from "@/utils/animationVariants";
import { projects } from "@/data/information";
import Card from "../ui/Card";

const Project = () => {
  return (
    <section id="projects">
      <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
        
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
          }}
        />

        <motion.div
          className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500 rounded-full blur-xl opacity-20"
          animate={floatingAnimation}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500 rounded-full blur-xl opacity-20"
          animate={{
            ...floatingAnimation,
            transition: { ...floatingAnimation.transition, delay: 2 },
          }}
        />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ y: [-15, -30, -15], opacity: [0, 1, 0] }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}

        <div className="relative z-10 text-center text-white p-10">
          <h1 className="text-5xl font-bold mb-4">My Projects</h1>
          <p className="text-lg mb-8">Explore my work and contributions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center mx-auto">
            {projects.map((project) => (
              <Card key={project.id} {...project} />
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent" />
      </div>
    </section>
  );
};

export default Project;
