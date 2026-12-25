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
    id: "bechedaw",
    title: "Bechedaw",
    description:
      "A community marketplace for buying and selling pre-owned goods with verified sellers, secure payments, and an AI shopping assistant.",
    category: "full-stack",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "javascript", name: "JavaScript" },
      { id: "react", name: "React" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "better-auth", name: "Better Auth" },
      { id: "mongodb", name: "MongoDB" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express.js" },
      { id: "stripe", name: "Stripe" },
      { id: "gemini", name: "Google Gemini" },
      { id: "vercel", name: "Vercel" },
    ],
    features: [
      "Browse verified pre-owned listings and search, filter, and save favourites.",
      "Create buyer or seller accounts with seller applications reviewed by admins.",
      "Complete Stripe test-mode payments and manage orders, reviews, and notifications.",
    ],
    image: "/project-previews/bechedaw-preview.png",
    clientGithubUrl:
      "https://github.com/MahabubMabba/bechedaw-client",
    serverGithubUrl:
      "https://github.com/MahabubMabba/bechedaw-server",
    liveUrl: "https://bechedaw-client-dusky.vercel.app/",
  },
  {
    id: "pizzahub",
    title: "Pizzahub",
    description:
      "A full-stack pizza ordering platform for customers, vendors, and administrators with product approval and premium membership.",
    category: "full-stack",
    technologies: [
      { id: "nextjs", name: "Next.js" },
      { id: "javascript", name: "JavaScript" },
      { id: "react", name: "React" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "better-auth", name: "Better Auth" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express.js" },
      { id: "mongodb", name: "MongoDB" },
      { id: "stripe", name: "Stripe" },
      { id: "vercel", name: "Vercel" },
    ],
    features: [
      "Browse approved pizzas, view details, place orders, and track order status.",
      "Manage vendor pizza products, incoming orders, and premium membership.",
      "Let administrators approve products and monitor users, orders, and payments.",
    ],
    image: "/project-previews/pizzahub-preview.png",
    clientGithubUrl:
      "https://github.com/MahabubMabba/pizzahub-client",
    serverGithubUrl:
      "https://github.com/MahabubMabba/pizzahub-server",
    liveUrl: "https://pizzahub-client-mauve.vercel.app/",
  },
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
