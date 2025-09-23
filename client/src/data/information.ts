import HTML from "@/assets/Language/html.png";
import CSS from "@/assets/Language/css.png";
import TailWind from "@/assets/Language/tailwind.png";
import JavaScript from "@/assets/Language/javascript.png";
import TypeScript from "@/assets/Language/typescript.png";
import Java from "@/assets/Language/java.png";
import ReactImage from "@/assets/Language/react.png";
import Vue from "@/assets/Language/vue.png";
import Golang from "@/assets/Language/golang.png";
import SpringBoot from "@/assets/Language/spring-boot.png";
import MySQL from "@/assets/Language/mysql.png";
import Next from "@/assets/Language/next-js.png";
import Dumbledoor from "@/assets/Projects/DUMBLE_DOOR.png";
import SolarPoweredFan from "@/assets/Projects/Solar-powered-fan.png";
import MODSHOP from "@/assets/Projects/MODSHOP.png";
import PetchaCamp from "@/assets/Projects/Petcha-camp.png";

export const projects = [
  {
    id: 1,
    title: "Dumbledoor",
    description:
      "(Just Frontend) innovative project born from the IOT Hackathon, aimed at integrating a web application with real-world hardware to solve everyday problems through technology",
    image: Dumbledoor,
    technologies: [
      "React.tsx",
      "Golang",
      "MySQL",
      "C++",
      "Arduino",
      "MQTT",
      "Docker",
    ],
    githubUrl: "https://github.com/Furturia/hackathoniot.git",
    liveUrl: "https://dumbledoor-ivory.vercel.app/",
    status: "completed",
    featured: true,
    enableHover: true,
    showActions: true
  },
  {
    id: 2,
    title: "Solar-powered-fan",
    description:
      "An IoT project that combines hardware and software to control a DC fan powered by solar energy. Users can scan a QR code to control the fan via a web application with login authentication and real-time feedback.",
    image: SolarPoweredFan,
    technologies: [
      "Vue.js",
      "Golang",
      "MySQL",
      "C++",
      "Arduino",
      "MQTT",
      "Docker",
    ],
    status: "completed",
    liveUrl : "https://solar-powered-fan.sit.kmutt.ac.th/",
    featured: true,
    enableHover: true,
    showActions: true,

  },
  {
    id: 3,
    title: "MODSHOP",
    description:
      "MODSHOP is a simulated e-commerce platform developed by a team of 3 students. Every member was required to work across all areas: Frontend, Backend, and Infrastructure. The development process was divided into 5 Sprints, and at the end of each sprint, we conducted a User Acceptance Test (UAT) with our advisor.",
    image: MODSHOP,
    technologies: [
      "Vue.js",
      "Java SpringBoot",
      "MySQL",
      "Docker",
      "Jira",
      "GitHub Actions",
    ],
    liveUrl: "http://intproj24.sit.kmutt.ac.th/kk1/",
    status: "in-progress",
    featured: true,
    enableHover: true,
    showActions: true,
  },
  {
    id: 4,
    title: "Petcha-camp-scholarship",
    description: "A full-stack web application for managing registration and activities of Petcha Camp, a scholarship event organized by KMUTT.",
    image:PetchaCamp,
    technologies: [
      "React.tsx",
      "Node.js",
      "Googleapis",
      "Docker",
      "Nginx"
    ],
  githubUrl: "https://github.com/Derlariel/Petcha-camp-scholarship.git",
  liveUrl: false,
  status:"completed",
  featured: false,
  enableHover: true,
  showActions: true,
  }
 
];


export const skills = [
  {
    id: 1,
    type: "skill",
    title: "HTML",
    description: "Markup language for creating web pages",
    image: HTML,
    skillLevel: "advanced",
    enableHover: false,
    showActions: false,

  },
  {
    id: 2,
    type: "skill",
    title: "CSS3",
    description: "Style sheet language for describing the presentation of a document written in HTML",
    image: CSS,
    skillLevel: "advanced",
    enableHover: false,
    showActions: false,
  },
  {
    id: 3,
    type: "skill",
    title: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid UI development",
    image: TailWind,
    skillLevel: "advanced",
    enableHover: false,
    showActions: false,
  },
  {
    id: 4,
    type: "skill",
    title: "JavaScript",
    description: "Programming language for web development",
    image: JavaScript,
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
  {
    id: 5,
    type: "skill",
    title: "Typescript",
    description: "Superset of JavaScript with static typing",
    image: TypeScript,
    skillLevel: "beginner",
    enableHover: false,
    showActions: false,
  },
  {
    id: 6,
    type: "skill",
    title: "Java",
    description: "Object-oriented programming language",
    image: Java,
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
  {
    id: 7,
    type: "skill",
    title: "Golang",
    description: "Statically typed, compiled programming language designed for simplicity and efficiency",
    image: Golang,
    skillLevel: "beginner",
    enableHover: false,
    showActions: false,
  },
  {
    id: 8,
    type: "skill",
    title: "Spring Boot",
    description: "Framework for building Java-based applications",
    image: SpringBoot,
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
  {
    id: 9,
    type: "skill",
    title: "React",
    description: "Frontend library for building user interfaces",
    image: ReactImage,
    technologies: ["Hooks", "Context", "Router"],
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
  {
    id: 10,
    type: "skill",
    title: "Next",
    description: "Frontend  framework for building user interfaces",
    image: Next,
    technologies: ["Next.js", "React", "Node.js"],
    skillLevel: "beginner",
    enableHover: false,
    showActions: false,
  },
  {
    id: 11,
    type: "skill",
    title: "Vue",
    description: "Frontend library for building user interfaces",
    image: Vue,
    technologies: ["Vue Router", "Vuex", "Composition API"],
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
  {
    id: 12,
    type: "skill",
    title: "MySQL",
    description: "Relational database management system",
    image: MySQL,
    technologies: ["SQL", "Database Design", "Data Modeling"],
    skillLevel: "intermediate",
    enableHover: false,
    showActions: false,
  },
];

export const contact = {
    name : "Kongphob Kongsan",
    education: "Bachelor of School of Information Technology, KMUTT, King Mongkut's University of Technology Thonburi",
    email : "kongphob.kong.work@gmail.com",
    instagram: "https://www.instagram.com/kp.sax/",
    githubUrl: "https://github.com/Derlariel",
    linkedinUrl: "https://www.linkedin.com/in/kongphob-kongsan-819749330/"
}