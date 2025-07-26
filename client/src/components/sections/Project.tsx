import React from "react";
import { motion } from "framer-motion";
import { floatingAnimation } from '@/utils/FloatInformationVariants'
import Card from "../ui/Card";
import Dumbledoor from "@/assets/Projects/DUMBLE_DOOR.png"
import SolarPoweredFan from "@/assets/Projects/Solar-powered-fan.png";
import MODSHOP from "@/assets/Projects/MODSHOP.png";
const Project = () => {
  // Animation variants

  return (
    <section id="projects">
      <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='60' height='60' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23grid)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Animated gradient orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"
            animate={floatingAnimation}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20"
            animate={{
              ...floatingAnimation,
              transition: { ...floatingAnimation.transition, delay: 2 },
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10"
            animate={{
              ...floatingAnimation,
              transition: { ...floatingAnimation.transition, delay: 4 },
            }}
          />
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -40, -20],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}

        {/* Main content */}
        <div className="relative z-10 text-center text-white p-10">
          <h1 className="text-5xl font-bold mb-4">My Projects</h1>
          <p className="text-lg mb-8">Explore my work and contributions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center mx-auto">
            {/* Example project cards */}
            <Card
              title="Dumbledoor"
              description="(Just Frontend) innovative project born from the IOT Hackathon, aimed at integrating a web application with real-world hardware to solve everyday problems through technology"
              image={Dumbledoor}
              technologies={["React.tsx" , "Golang" , "MySQL" , "C++" , "Arduino" , "MQTT" , "Docker"]}
              githubUrl="https://github.com/Furturia/hackathoniot.git"
              liveUrl="https://dumbledoor-ivory.vercel.app/"
              status="completed"
              featured={true}
              enableHover={true}
              showActions={true}
            />
            <Card
             title="Solar-powered-fan"
             description="(Just Frontend) An IoT project that combines hardware and software to control a DC fan powered by solar energy. Users can scan a QR code to control the fan via a web application with login authentication and real-time feedback." 
             image={SolarPoweredFan}
             technologies={["Vue.js" , "Golang" , "MySQL" , "C++" , "Arduino" , "MQTT" , "Docker"]}
             status="in-progress"
             featured={true}
              enableHover={true}
              showActions={true}
             />
              <Card
             title="MODSHOP"
             description="MODSHOP is a simulated e-commerce platform developed by a team of 3 students. Every member was required to work across all areas: Frontend, Backend, and Infrastructure. The development process was divided into 5 Sprints, and at the end of each sprint, we conducted a User Acceptance Test (UAT) with our advisor." 
             image={MODSHOP}
             technologies={["Vue.js" , "Java SpringBoot" , "MySQL" , "Docker" , "Jira" , "GitHub Actions"]}
             liveUrl="http://intproj24.sit.kmutt.ac.th/kk1/"
             status="in-progress"
             featured={true}
              enableHover={true}
              showActions={true}
             />
             
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent" />
      </div>
    </section>
  );
};

export default Project;
