export type ProjectCategory =
  | "full-stack"
  | "frontend"
  | "backend"
  | "academic-practice";

export type ProjectCategoryOption = {
  id: ProjectCategory | "all";
  label: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategoryOption["id"], "all">;
  technologies: {
    id: string;
    name: string;
  }[];
  features: string[];
  image?: string;
  githubUrl?: string;
  clientGithubUrl?: string;
  serverGithubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projectCategories: ProjectCategoryOption[] = [
  { id: "all", label: "All" },
  { id: "full-stack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "academic-practice", label: "Academic & Practice" },
];

export const projects: Project[] = [
  {
    id: "social-development-events",
    title: "Social Development Events Platform",
    description:
      "A community platform for discovering, creating, managing, and joining social development events.",
    category: "full-stack",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "javascript", name: "JavaScript" },
      { id: "react", name: "React" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "better-auth", name: "Better Auth" },
      { id: "react-toastify", name: "React Toastify" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express.js" },
      { id: "mongodb", name: "MongoDB" },
      { id: "jsonwebtoken", name: "JSON Web Token" },
      { id: "vercel", name: "Vercel" },
    ],
    features: [
      "Register or sign in with email and Google.",
      "Create, browse, edit, and delete social development events.",
      "Join events and manage joined events.",
    ],
    image: "/project-previews/social-development-events-preview.png",
    clientGithubUrl:
      "https://github.com/MahabubMabba/social-development-events-client",
    serverGithubUrl:
      "https://github.com/MahabubMabba/social-development-events-server",
    liveUrl: "https://social-development-events-client-steel.vercel.app/",
  },
  {
    id: "PizzaHub",
    title: "Pizza ",
    description:
      "A community platform for discovering, creating, managing, and joining social development events.",
    category: "full-stack",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "javascript", name: "JavaScript" },
      { id: "react", name: "React" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "better-auth", name: "Better Auth" },
      { id: "react-toastify", name: "React Toastify" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express.js" },
      { id: "mongodb", name: "MongoDB" },
      { id: "jsonwebtoken", name: "JSON Web Token" },
      { id: "vercel", name: "Vercel" },
    ],
    features: [
      "Register or sign in with email and Google.",
      "Create, browse, edit, and delete social development events.",
      "Join events and manage joined events.",
    ],
    image: "/project-previews/social-development-events-preview.png",
    clientGithubUrl:
      "https://github.com/MahabubMabba/social-development-events-client",
    serverGithubUrl:
      "https://github.com/MahabubMabba/social-development-events-server",
    liveUrl: "https://social-development-events-client-steel.vercel.app/",
  },
  {
    id: "bazar-dor",
    title: "Bazar Dor",
    description:
      "A Bangladesh market-price tracker for comparing everyday product prices and viewing market-wise trends.",
    category: "academic-practice",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "react", name: "React" },
      { id: "typescript", name: "TypeScript" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "daisyui", name: "DaisyUI" },
      { id: "better-auth", name: "Better Auth" },
      { id: "mongodb", name: "MongoDB" },
      { id: "react-toastify", name: "React Toastify" },
    ],
    features: [
      "Browse product prices by category.",
      "Compare minimum, maximum, and average prices.",
      "Track rising and falling market prices.",
    ],
    image: "/project-previews/bazar-dor.png",
    githubUrl: "https://github.com/MahabubMabba/7th-Assignment",
    liveUrl: "https://7th-assignment-omega.vercel.app/",
  },
  {
    id: "fitlog",
    title: "FitLog",
    description:
      "A responsive workout library for viewing exercises, creating a daily plan, and saving workouts.",
    category: "academic-practice",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "react", name: "React" },
      { id: "typescript", name: "TypeScript" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "daisyui", name: "DaisyUI" },
    ],
    features: [
      "Browse workouts and view exercise details.",
      "Add workouts to a daily plan or saved list.",
      "Track duration and calories.",
    ],
    image: "/project-previews/fitlog-preview.png",
    githubUrl: "https://github.com/MahabubMabba/6th-Assignment",
    liveUrl: "https://6th-assignment-flax.vercel.app/",
    featured: true,
  },
];
