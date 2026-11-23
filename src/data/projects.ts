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
  {
    id: "devstack",
    title: "DevStack",
    description:
      "A React application for exploring web development technologies and building a personal technology stack.",
    category: "academic-practice",
    technologies: [
      { id: "react", name: "React" },
      { id: "typescript", name: "TypeScript" },
      { id: "javascript", name: "JavaScript" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "react-toastify", name: "React Toastify" },
    ],
    features: [
      "Browse technologies by category, rating, and difficulty.",
      "Add technologies to or remove them from a personal stack.",
      "Receive interactive toast notifications.",
    ],
    image: "/project-previews/devstack.png",
    githubUrl: "https://github.com/MahabubMabba/5th-Assignment",
    liveUrl: "https://subtle-cajeta-6d13ae.netlify.app/",
    featured: true,
  },
];
