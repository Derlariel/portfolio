type Role = {
  role: string;
  organization: string;
  period: string;
  highlights?: { title: string; description: string }[];
};

export const experience: Role[] = [
  {
    role: "Full Stack Developer Intern",
    organization: "ClickNext Co., Ltd.",
    period: "6 months",
    highlights: [
      { title: "AI content platform", description: "Developed features for generating SEO content, tuning the tone of voice, and creating product-led articles." },
      { title: "API management", description: "Built tools for inspecting API requests and responses directly in the web dashboard." },
      { title: "Monitoring dashboard", description: "Built views for live traffic, error codes, API usage rankings, and AI-generated performance insights." },
    ],
  },
  {
    role: "AI Engineer",
    organization: "Freelance",
    period: "1 month",
  },
];

export const academy = {
  program: "B.Sc. in Information Technology",
  university: "King Mongkut’s University of Technology Thonburi",
  period: "2023 – Present",
  projects: [
    { title: "SIT AiOps Preventive Incidents", kind: "Capstone", description: "An incident monitoring workflow that uses log analysis and anomaly detection to support root-cause investigation.", workHref: "#sit-aiops" },
    { title: "Waste Image Classification", kind: "Course project", description: "Compared a baseline convolutional network with MobileNetV2 to classify seven kinds of waste." },
  ],
};
