/**
 * All the words, links and lists shown on the portfolio live in this file.
 * Edit a value here and the page updates; add an item to a list to add a card.
 */

import employeeRecordImage from "@/assets/employee-record-system.webp.asset.json";
import webFileSyndicateImage from "@/assets/web-file-syndicate.webp.asset.json";

export const profile = {
  name: "Ramisetti Kowshik Kumar",
  shortName: "Kowshik Kumar",
  initials: "KK",
  title: "Software Developer & CS Student",
  location: "Eluru, Andhra Pradesh",
  email: "kowshikkumarramishetti6@gmail.com",
  phoneDisplay: "+91 77801 01395",
  phoneHref: "tel:+917780101395",
  linkedin: "https://www.linkedin.com/in/kowshikkumar21",
  github: "https://github.com/kowshik-71",
  resume: "https://drive.google.com/file/d/16SXACqkOvGsVZIkROeTkgw-JaG9Ld8Xm/view?usp=sharing",
  availability: "Open to internships and entry-level software developer roles",
  intro:
    "I'm a B.Tech student who enjoys turning ideas into clean, reliable software. I'm looking for a team where I can contribute from day one, learn quickly from experienced engineers, and grow into a strong developer.",
  linkedinLabel: "linkedin.com/in/kowshikkumar21",
  githubLabel: "github.com/kowshik-71",
  tagline: "Building practical software, one project at a time.",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  heading: "A developer in the making, focused on fundamentals",
  paragraphs: [
    "I am an adaptable team player passionate about full-stack web development and building practical apps using Python, HTML, CSS, JavaScript, and MySQL. Backed by hands-on internship experience.",
    "My goal is to start my career in an entry-level Software Developer role to solve real-world problems and grow with a dynamic team.",
  ],
  education: "B.Tech in Computer Science and Engineering, Sir C R Reddy College of Engineering",
  interests: ["Full-Stack Development", "Python", "Web Technologies"],
  strengths: ["Teamwork", "Adaptability"],
  careerGoal: "Software Developer",
};

/** The short line shown under each section title. */
export const sectionIntros = {
  skills: "Grouped by area so you can scan quickly.",
  projects: "Each project lists the problem it solves, how it works and the tools behind it.",
  certifications: "Certifications, workshops and internship experience.",
  contact:
    "I'm open to internships and entry-level software developer roles. The quickest way to reach me is by email.",
};

export type SkillIcon = "code" | "frontend" | "backend" | "database" | "tools" | "concepts";

export const skillGroups: { category: string; icon: SkillIcon; skills: string[] }[] = [
  { category: "Programming Languages", icon: "code", skills: ["C", "Python", "Java"] },
  { category: "Frontend", icon: "frontend", skills: ["HTML", "CSS"] },
  { category: "Backend", icon: "backend", skills: ["JavaScript"] },
  { category: "Databases", icon: "database", skills: ["MySQL"] },
  { category: "Developer Tools", icon: "tools", skills: ["VS Code", "MS Excel"] },
  { category: "Core Concepts", icon: "concepts", skills: ["OOPS", "DBMS", "OS"] },
];

export type Project = {
  title: string;
  /** Picture shown at the top of the card, and its description for screen readers. */
  image: string;
  imageAlt: string;
  problem: string;
  description: string;
  features: string[];
  technologies: string[];
  /** Add the repository link here once it is public. */
  github?: string;
  /** Add the live demo link here if the project is hosted. */
  demo?: string;
};

/** To add a project, copy one block below and change its details. */
export const projects: Project[] = [
  {
    title: "Employee Record System",
    image: employeeRecordImage.url,
    imageAlt: "Illustration of a database beside a grid of employee record cards",
    problem: "Eliminates manual tracking errors and slow searches for HR teams.",
    description:
      "A Python and MySQL app that lets users quickly add, view, update, and delete employee records.",
    features: [
      "Full CRUD operations",
      "Fast search by employee ID",
      "Duplicate entry validation",
    ],
    technologies: ["Python", "MySQL", "SQL"],
  },
  {
    title: "Web File Syndicate",
    image: webFileSyndicateImage.url,
    imageAlt: "Illustration of image, document and slide files being converted and compressed",
    problem: "Helps users avoid switching between multiple cluttered sites for daily file tasks.",
    description:
      "A full-stack web studio that converts, compresses, and organizes images, PDFs, and documents in real time with live full-screen previews.",
    features: [
      "Exact KB/MB image compression, format conversion, collages, and filters",
      "Two-way PDF conversions (Word, PPT, Images), merging, and page editing",
      "Live full-screen output preview and instant session downloads",
    ],
    technologies: ["Python & Flask", "Pillow, PyMuPDF & PyPDF", "HTML5, CSS3 & JavaScript"],
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "Sir C R Reddy College of Engineering",
    period: "2024 – 2027",
    details: [
      { label: "CGPA", value: "8.92" },
      { label: "Relevant coursework", value: "Python / Java, DBMS, OOPS" },
      {
        label: "Projects & activities",
        value:
          "Built Python and MySQL academic projects (Employee Record System, Password Strength Checker) and participated in college coding labs and technical workshops.",
      },
    ],
  },
  {
    degree: "Diploma",
    school: "Sir C Ramalinga Reddy Polytechnic",
    period: "2021 – 2024",
    details: [{ label: "Percentage", value: "96.98%" }],
  },
];

export type CredentialKind = "Certification" | "Workshop" | "Internship";

export const credentials: { kind: CredentialKind; title: string; issuer: string; date: string }[] = [
  { kind: "Certification", title: "Python for Data Science", issuer: "IBM", date: "2025" },
  { kind: "Certification", title: "AWS Cloud Computing", issuer: "APSSDC", date: "2024" },
  { kind: "Workshop", title: "Data Science Workshop", issuer: "ESDP", date: "2026" },
  {
    kind: "Internship",
    title: "Full Stack Development Intern (Python)",
    issuer: "Data Valley India Pvt. Ltd",
    date: "May 2026 – June 2026",
  },
];
