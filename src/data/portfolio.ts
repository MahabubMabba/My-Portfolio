export type NavigationItem = {
  id: string;
  label: string;
};

export type EducationRecord = {
  id: string;
  qualification: string;
  institution: string;
  detailLabel: string;
  detail: string;
  Year: number;
  period?: string;
};

export type Skill = {
  id: string;
  name: string;
  category: "Frontend" | "Backend" | "Tools";
};

export type ExperienceRecord = {
  id: string;
  position: string;
  organization: string;
  employmentType: "Internship" | "Freelance" | "Full-time" | "Part-time" | "Other";
  startDate: string;
  endDate?: string;
  description: string;
  technologies: string[];
  companyLogo?: string;
};

export type CertificationRecord = {
  id: string;
  name: string;
  issuer: string;
  issuedAt?: string;
};

export type SocialLink = {
  id: string;
  label: string;
  username: string;
  href: string;
};

export const navigationItems: NavigationItem[] = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT ME" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
];

export const educationRecords: EducationRecord[] = [
  {
    id: "ssc",
    qualification: "Secondary School Certificate",
    institution: "Ibn Taimiya School and College",
    detailLabel: "GROUP",
    detail: "Science",
    Year: 2023,
    period: "2023",
  },
  {
    id: "diploma",
    qualification: "Diploma in Engineering",
    institution: "Habiganj Polytechnic Institute",
    detailLabel: "DEPARTMENT",
    detail: "Computer Science and Technology",
    Year: 2028,
    period: "2023–Present",
  },
];

export const skills: Skill[] = [
  { id: "html", name: "HTML", category: "Frontend" },
  { id: "css", name: "CSS", category: "Frontend" },
  { id: "javascript", name: "JavaScript", category: "Frontend" },
  { id: "typescript", name: "TypeScript", category: "Frontend" },
  { id: "react", name: "React.js", category: "Frontend" },
  { id: "nextjs", name: "Next.js", category: "Frontend" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend" },
  { id: "daisyui", name: "DaisyUI", category: "Frontend" },
  { id: "heroui", name: "HeroUI", category: "Frontend" },
  { id: "shadcn", name: "ShadCN", category: "Frontend" },
  { id: "nodejs", name: "Node.js", category: "Backend"},
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    
  },
  { id: "better-auth", name: "Better Auth", category: "Backend" },
  { id: "mongodb", name: "MongoDB", category: "Backend" },
  { id: "git", name: "Git", category: "Tools" },
  { id: "github", name: "GitHub", category: "Tools" },
  { id: "vscode", name: "VS Code", category: "Tools" },
];

export const skillCategories: Skill["category"][] = [
  "Frontend",
  "Backend",
  "Tools",
];

export const experienceRecords: ExperienceRecord[] = [];

export const certifications: CertificationRecord[] = [];

export const contact = {
  email: "mahabub.web.dev@gmail.com",
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    username: "MahabubMabba",
    href: "https://github.com/MahabubMabba",
  },
  {
    id: "facebook",
    label: "Facebook",
    username: "Mahabub.Hasan.Mabba",
    href: "https://www.facebook.com/Mahabub.Hasan.Mabba",
  },
  {
    id: "instagram",
    label: "Instagram",
    username: "hasan_mabba",
    href: "https://www.instagram.com/hasan_mabba",
  },
  {
    id: "linkedin",
    label: "Linkedin",
    username: "Mahabub Hasan",
    href: "https://www.linkedin.com/in/mahabub-hasan-mabba/"
  }
];
