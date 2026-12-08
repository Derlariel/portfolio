import dumbledoor from "@/assets/Projects/DUMBLE_DOOR.png";
import modshop from "@/assets/Projects/MODSHOP.png";
import petchaCamp from "@/assets/Projects/Petcha-camp.png";
import solarFan from "@/assets/Projects/Solar-powered-fan.png";

export const projects = [
  {
    slug: "modshop",
    title: "MODSHOP",
    category: "E-commerce",
    description: "A team-built mobile shop for browsing and filtering products. I worked across the Vue frontend, Spring Boot API, and Docker infrastructure.",
    image: modshop,
    technologies: ["Vue.js", "Spring Boot", "MySQL", "Docker", "Jira", "GitHub Actions"],
    liveUrl: "http://intproj24.sit.kmutt.ac.th/kk1/",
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
  { title: "Backend", items: ["Java", "Spring Boot", "Go", "Node.js", "MySQL"] },
  { title: "Infrastructure", items: ["Docker", "Nginx", "GitHub Actions", "MQTT"] },
];

export const contact = {
  name: "Kongphob Kongsan",
  email: "kongphob.kong.work@gmail.com",
  github: "https://github.com/Derlariel",
  linkedin: "https://www.linkedin.com/in/kongphob-kongsan-819749330/",
  instagram: "https://www.instagram.com/kp.sax/",
};
