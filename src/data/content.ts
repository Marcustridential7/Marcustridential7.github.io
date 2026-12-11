// All site content lives here. Edit this file to update the portfolio;
// the components only render what they are given.

export const profile = {
  name: "Marcus",
  surname: "Cheshari",
  status: "Available for projects & collaborations",
  tagline:
    "Software engineer, cybersecurity analyst and database engineer in Nairobi, building secure, scalable systems for African problems.",
  email: "marcossiret@gmail.com",
  github: "https://github.com/Marcustridential7",
  linkedin: "https://linkedin.com/in/marcus-junior-740948260",
  location: "Nairobi, Kenya",
};

export const stats = [
  { title: "Full-stack", note: "Next.js · React · Python" },
  { title: "Secure by design", note: "OWASP Top 10 mindset" },
  { title: "Data-first", note: "PostgreSQL · MySQL" },
  { title: "Nairobi, KE", note: "Africa-first builder" },
];

export const about = {
  heading: "Self-taught. Security-minded. Shipping.",
  paragraphs: [
    "I build full-stack web applications, design relational databases, integrate APIs and apply cybersecurity practices from the first line of code, not as an afterthought.",
    "My background spans Python, JavaScript, TypeScript, React, Next.js and SQL, plus networking and systems troubleshooting. I learn fast, think analytically and focus on solutions that stay reliable under real use.",
    "I care about secure software engineering, artificial intelligence and scalable architecture, and I like pointing all of it at infrastructure gaps across Africa.",
  ],
  focus: [
    "Secure software engineering",
    "AI-assisted products",
    "Scalable system architecture",
    "Relational database design",
    "Technology for African markets",
  ],
};

export const skills = [
  { title: "Software Engineering", sub: "build", items: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "HTML5", "CSS3", "REST APIs", "Responsive Web"] },
  { title: "Database Engineering", sub: "store", items: ["PostgreSQL", "MySQL", "SQLite", "Database Design", "SQL Optimization", "Data Modeling"] },
  { title: "Cybersecurity", sub: "protect", items: ["Vulnerability Assessment", "Threat Analysis", "Secure Coding", "OWASP Top 10", "Risk Assessment", "Security Awareness"] },
  { title: "Networking & IT", sub: "support", items: ["TCP/IP", "Windows", "Linux", "Hardware Diagnostics", "Troubleshooting", "Cloud Fundamentals"] },
  { title: "AI & Productivity", sub: "accelerate", items: ["AI-assisted Development", "Prompt Engineering", "Technical Research", "Workflow Automation"] },
  { title: "Professional", sub: "collaborate", items: ["Problem Solving", "Analytical Thinking", "Teamwork", "Leadership", "Communication", "Adaptability"] },
];

export type Project = {
  name: string;
  status: string;
  sub: string;
  description: string;
  features: string[];
  stack: string[];
  link?: string; // add a live or repo URL here once it exists
};

export const projects: Project[] = [
  {
    name: "CyberShield Kenya",
    status: "In development",
    sub: "Next.js · Cybersecurity",
    description:
      "A cybersecurity platform focused on digital security awareness and practical cyber defense resources, built to help Kenyans and local organisations protect themselves online.",
    features: ["Security awareness content", "Practical defense resources", "Built on Next.js"],
    stack: ["Next.js", "TypeScript", "Security"],
  },
  {
    name: "FarmAssist",
    status: "In design",
    sub: "AI · Agriculture",
    description:
      "An AI-powered agriculture platform that connects the farm to the market: spot problems early, plan around the weather and sell produce, including for export.",
    features: ["Crop disease detection", "Weather intelligence", "Produce marketplace", "Export management"],
    stack: ["AI / ML", "Marketplace", "AgriTech"],
  },
];

export const education = [
  { school: "St. Joseph’s Boys High School", award: "Kenya Certificate of Secondary Education (KCSE)", years: "2020 – 2024" },
  { school: "Mokosu Woningen Primary School", award: "Kenya Certificate of Primary Education (KCPE)", years: "2009 – 2019" },
];
