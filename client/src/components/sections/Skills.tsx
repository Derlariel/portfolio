import React from "react";
import { motion } from "framer-motion";
import { floatingAnimation } from "@/utils/FloatInformationVariants";
import Card from "../ui/Card";
import HTML from "@/assets/Language/html.png"
import CSS from "@/assets/Language/css.png"
import TailWind from "@/assets/Language/tailwind.png"
import JavaScript from "@/assets/Language/javascript.png"
import TypeScript from "@/assets/Language/typescript.png"
import Java from "@/assets/Language/java.png"
import ReactImage from "@/assets/Language/react.png"
import Vue from "@/assets/Language/vue.png"
import Golang from "@/assets/Language/golang.png"
import SpringBoot from "@/assets/Language/spring-boot.png";
import MySQL from "@/assets/Language/mysql.png";
import Next from "@/assets/Language/next-js.png";
const Skills = () => {
  return (
    <section id="skills">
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
          <h1 className="text-5xl font-bold mb-4">Skills</h1>
          <p className="text-lg mb-8">Explore my skills and expertise</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center mx-auto">
            <Card
              type="skill"
              title="HTML"
              description="Markup language for creating web pages"
              image={HTML}
              skillLevel="advanced"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="CSS3"
              description="Style sheet language for describing the presentation of a document written in HTML"
              image={CSS}
              skillLevel="advanced"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Tailwind CSS"
              description="Utility-first CSS framework for rapid UI development"
              image={TailWind}
              skillLevel="advanced"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="JavaScript"
              description="Programming language for web development"
              image={JavaScript}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Typescript"
              description="Superset of JavaScript with static typing"
              image={TypeScript}
              skillLevel="beginner"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Java"
              description="Object-oriented programming language"
              image={Java}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Golang"
              description="Statically typed, compiled programming language designed for simplicity and efficiency"
              image={Golang}
              skillLevel="beginner"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Spring Boot"
              description="Framework for building Java-based applications"
              image={SpringBoot}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="React"
              description="Frontend library for building user interfaces"
              image={ReactImage}
              technologies={["Hooks", "Context", "Router"]}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Next"
              description="Frontend  framework for building user interfaces"
              image={Next}
              technologies={["Next.js", "React", "Node.js"]}
              skillLevel="beginner"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="Vue"
              description="Frontend library for building user interfaces"
              image={Vue}
              technologies={["Vue Router", "Vuex", "Composition API"]}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            <Card
              type="skill"
              title="MySQL"
              description="Relational database management system"
              image={MySQL}
              technologies={["SQL", "Database Design", "Data Modeling"]}
              skillLevel="intermediate"
              enableHover={false}
              showActions={false}
            />
            
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent" />
      </div>
    </section>
  );
};

export default Skills;
