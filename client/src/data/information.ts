import type { StaticImageData } from "next/image";
import dumbledoor from "@/assets/Projects/DUMBLE_DOOR.png";
import modshop from "@/assets/Projects/MODSHOP.png";
import petchaCamp from "@/assets/Projects/Petcha-camp.png";
import solarFan from "@/assets/Projects/Solar-powered-fan.png";
import sompong from "@/assets/Projects/sompong-battery.webp";

type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image?: StaticImageData;
  imageAlt?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "sit-aiops",
    title: "SIT AiOps Preventive Incidents",
    category: "Year 4 capstone",
    description: "An AIOps dashboard for monitoring incidents, detecting anomalies in logs, and using AI to help investigate root causes.",
    technologies: [
      "Grafana Stack (Prometheus, Loki, Tempo)",
      "OpenTelemetry (OTel)",
      "Ollama (Qwen2.5 1.5B)",
      "Vue 3",
      "FastAPI",
      "Python",
      "Docker",
    ],
    liveUrl: "https://bscit.sit.kmutt.ac.th/capstone26/cp26pt1/#/login",
    liveLabel: "Open login page",
    note: "Source code may be shared in the future.",
  },
  {
    slug: "sompong-battery",
    title: "Sompong Battery Website",
    category: "Freelance client work",
    description: "Built the website for a mobile car battery service using the layout and visual design approved by the client.",
    image: sompong,
    imageAlt: "A technician servicing a vehicle, from the Sompong Battery website",
    technologies: ["Next.js", "React", "Firebase"],
    liveUrl: "https://www.sompong-battery.com/",
  },
  {
    slug: "modshop",
    title: "MODSHOP",
    category: "Web Application Integrated Project",
    description: "A team-built mobile shop for browsing and filtering products. I worked across the Vue frontend, Spring Boot API, and Docker infrastructure.",
    image: modshop,
    technologies: ["Vue.js", "Spring Boot", "MySQL", "Docker", "Jira", "GitHub Actions"],
    githubUrl: "https://github.com/Derlariel/MODSHOP-Web-Application-integrated-project",
  },
  {
    slug: "petcha-camp",
    title: "Petcha Camp Scholarship",
    category: "Registration platform",
    description: "A full-stack application for managing registrations and activities for a KMUTT scholarship camp.",
    image: petchaCamp,
    technologies: ["React", "Node.js", "Google APIs", "Docker", "Nginx"],
    githubUrl: "https://github.com/Derlariel/Petcha-camp-scholarship",
  },
  {
    slug: "dumbledoor",
    title: "Dumbledoor",
    category: "IoT hackathon",
    description: "I built the frontend for a hackathon project that connected a web application to hardware.",
    image: dumbledoor,
    technologies: ["React", "TypeScript", "Go", "MySQL", "C++", "Arduino", "MQTT", "Docker"],
    githubUrl: "https://github.com/Furturia/hackathoniot",
    liveUrl: "https://dumbledoor-ivory.vercel.app/",
  },
  {
    slug: "solar-fan",
    title: "Solar-powered Fan",
    category: "IoT application",
    description: "A web dashboard for controlling a solar-powered DC fan through a QR code, with sign-in and real-time feedback.",
    image: solarFan,
    technologies: ["Vue.js", "Go", "MySQL", "C++", "Arduino", "MQTT", "Docker"],
    liveUrl: "https://solar-powered-fan.sit.kmutt.ac.th/",
  },
];

export const skills = [
  { title: "Frontend", items: ["Next.js", "React", "Vue.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Java", "Spring Boot", "Go (Golang)", "PHP", "Lumen", "Node.js", "MySQL"] },
  { title: "AI & LLMs", items: ["LLM Integration", "Ollama", "Qwen2.5", "AI-Assisted Incident Analysis"] },
  { title: "Infrastructure", items: ["Docker", "Nginx", "GitHub Actions", "MQTT"] },
];

export const contact = {
  name: "Kongphob Kongsan",
  email: "kongphob.kong.work@gmail.com",
  github: "https://github.com/Derlariel",
  linkedin: "https://www.linkedin.com/in/kongphob-kongsan-819749330/",
  instagram: "https://www.instagram.com/kp.sax/",
};
