import {
  CodeXml,
  Palette,
  Layers,
  Wrench,
  Rocket,
  BookOpen,
  LucideIcon,
} from "lucide-react";
import pooshaImg from "./assets/projects/pooshamod.png";
import nextDashImg from "./assets/projects/nextdash.png";

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
};

export type About = {
  paragraphs: string[];
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  large?: boolean;
};

export type SkillGroup = {
  category: string;
  icon: LucideIcon;
  items: string[];
};

export type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
};

export type Post = {
  title: string;
  date: string;
  url: string;
};

export const profile: Profile = {
  name: "Mobina Alimohammadi",
  role: "Front-End Developer",
  tagline:
    "Front-End Developer focused on building fast, scalable, and production-ready web applications with clean architecture and great user experience.",
  location: "Tehran",
  email: "mobinaalimohammdi20@gmail.com",
  github: "https://github.com/mobicodes21",
  linkedin: "https://www.linkedin.com/in/mobina-alimohammadi-643377346",
  resumeUrl: "/mobina-alimohammadi-resume.pdf",
};

export const about: About = {
  paragraphs: [
    "I'm a Front-End Developer specializing in React, Next.js and TypeScript, building responsive, scalable, and maintainable web applications. I enjoy turning complex ideas into clean, intuitive user experiences.",

    "I believe great software comes from thoughtful design, clean architecture, and continuous learning. I'm always exploring modern tools and better ways to build fast, accessible, and user-focused products.",
  ],
};

export const features: Feature[] = [
  {
    icon: CodeXml,
    title: "Problem Solving",
    description:
      "Breaking complex problems into practical, maintainable solutions.",
    large: true,
  },
  {
    icon: Rocket,
    title: "UI Engineering",
    description:
      "Building responsive interfaces that balance usability, accessibility, and performance.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Exploring modern technologies and best practices to continuously improve as a developer.",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages & Frameworks",
    icon: CodeXml,
    items: ["JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    category: "UI & styling",
    icon: Palette,
    items: [
      "Tailwind CSS",
      "Material UI",
      "Mantine UI",
      "Bootstrap",
      "shadcn/ui",
    ],
  },
  {
    category: "State management",
    icon: Layers,
    items: ["Redux Toolkit", "Zustand", "React Query"],
  },
  {
    category: "Tools & workflow",
    icon: Wrench,
    items: ["Playwright", "Git", "GitHub", "CI/CD"],
  },
];

export const projects: Project[] = [
  {
    title: "PooshaMod - E-commerce Web App",
    description:
      "A modern e-commerce web application built with React and Vite, focused on performance and clean user experience. Implemented scalable state management using Redux Toolkit, built reusable UI components with MUI and Styled Components, and integrated a mock API for realistic data flow. Delivered a fully responsive shopping experience with product browsing, cart functionality, and form validation using Formik and Yup.",

    image: pooshaImg,
    stack: [
      "React",
      "Redux Toolkit",
      "MUI",
      "Responsive UI",
      "Vite",
      "Styled Components",
      "Formik",
      "Yup",
    ],
    liveUrl: "https://mini-ecommerce-ikko.vercel.app/",
    repoUrl: "https://github.com/mobicodes21/mini-ecommerce",
  },
  {
    title: "NextDash - Full-Stack Admin Dashboard",
    description:
      "A full-stack admin dashboard built with Next.js and Supabase for managing users and products through a secure, responsive interface. Implemented authentication, CRUD operations, image uploads with Supabase Storage, and server-side data handling using Next.js App Router. Designed a scalable component architecture with responsive layouts, search, pagination, and protected routes to deliver a production-like admin experience.",
    image: nextDashImg,

    stack: [
      "Next.js",
      "Supabase",
      "Responsive UI",
      "Authentication",
      "File Upload",
      "CRUD",
      "Protected Routes",
    ],
    liveUrl:
      "https://next-dash-2exdk5ikd-mobicodes21s-projects.vercel.app/login",
    repoUrl: "https://github.com/mobicodes21/NextDash",
  },
  {
    title: "Project Three",
    description:
      "A short, specific description of what this project does and why it exists.",
    image: "",

    stack: ["TypeScript", "Next.js"],
    liveUrl: "#",
    repoUrl: "#",
  },
];

export const posts: Post[] = [
  {
    title: "Why I stopped over-engineering side projects",
    date: "2026-05-12",
    url: "#",
  },
  {
    title: "Notes on debugging things that work on my machine",
    date: "2026-04-02",
    url: "#",
  },
];
