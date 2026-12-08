import {
  AppWindow,
  BriefcaseBusiness,
  Code2,
  Database,
  FolderKanban,
  GitGraph,
  Home,
  Lock,
  LockOpen,
  SquareTerminal,
} from "lucide-react";

export const NAVLINKS = [
  {
    label: "Home",
    href: "#home",
    icon: Home,
  },
  {
    label: "Skills",
    href: "#skills",
    icon: Code2,
  },
  {
    label: "Experience",
    href: "#work",
    icon: BriefcaseBusiness,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: FolderKanban,
  },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/confidential-info",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nikhil-choudhary-2a5044271/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Gmail",
    href: "cnikhil1000@gmail.com",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <g
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
        >
          <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
          <rect width="20" height="16" x="2" y="4" rx="2" />
        </g>
      </svg>
    ),
  },
  {
    label: "Whatsapp",
    href: "8275622486",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"
        />
      </svg>
    ),
  },
];

export const SKILLS = [
  {
    title: "Frontend Development",
    tag: "01 / UI & INTERACTION",
    category: "frontend",
    icon: AppWindow,
    label: "UI",
    description:
      "Building responsive, interactive, and user-friendly web interfaces with modern frontend technologies.",
    skill: ["HTML5", "CSS", "JavaScript", "React", "NextJS"],
  },
  {
    title: "Backend Development",
    tag: "02 / DATA & APIS",
    category: "backend",
    icon: Database,
    label: "API",
    description:
      "Developing scalable server-side applications, managing databases, and building efficient data-driven systems.",
    skill: ["NodeJS", "MySQL", "PostgreSQL", "Drizzle", "Prisma", "Convex"],
  },
  {
    title: "Programming Language",
    tag: "03 / CORE LOGIC",
    category: "languages",
    icon: SquareTerminal,
    label: "LANG",
    description:
      "Applying programming fundamentals, problem-solving, and logical thinking to build efficient software solutions.",
    skill: ["JavaScript", "C++", "Java(Basics)", "Python"],
  },
  {
    title: "Deployment",
    tag: "04 / DEVOPS",
    category: "deployment",
    icon: GitGraph,
    label: "TOOL",
    description:
      "CI/CD pipelines, containerization, and cloud deployment strategies for scalable applications.",
    skill: ["Git", "Github", "Docker"],
  },
];

export const EXPERIENCES = [
  {
    role: "NextJS Developer",
    company: "Codeation",
    location: "Remote",
    period: "March 2025 — Present",
    current: true,
    bullets: [
      "Built responsive React and Next.js interfaces with smooth state transitions and reusable component patterns.",
      "Designed PostgreSQL schemas using Drizzle and Prisma, cutting API query latency across core dashboards.",
      "Collaborated on real-time backend workflows powered by Node.js and Convex.",
    ],
    tech: ["NextJS", "React", "NodeJS", "PostgreSQL", "Prisma", "Convex"],
  },
  {
    role: "FullStack Intern",
    company: "JungleWords (Delta School)",
    location: "Mohali",
    period: "April 2024 — September 2024",
    current: false,
    bullets: [
      "Built responsive React and Next.js interfaces with smooth state transitions and reusable component patterns.",
      "Designed PostgreSQL schemas using Drizzle and Prisma, cutting API query latency across core dashboards.",
      "Collaborated on real-time backend workflows powered by Node.js and Convex.",
    ],
    tech: ["NextJS", "React", "NodeJS", "PostgreSQL", "Prisma", "Convex"],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Respondex",
    description:
      "Developed a full-stack CRM platform using Next.js, TypeScript, and Shadcn UI, featuring 5+ modules including Customers, Invoices, Tickets, Products, and Attendance. Integrated Convex for real-time data synchronization, WhatsApp Business messaging through Evolution API and Meta Cloud API, and WorkOS authentication with Role-Based Access Control (RBAC) for secure user management.",
    tech: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Convex",
      "Tailwind CSS",
      "WorkOS",
    ],
    category: "Full Stack",
    type: "Company Project",
    type_icon: Lock,
  },
  {
    id: 2,
    title: "New Finance",
    description:
      "Built a multi-tenant financial management platform using Next.js, Prisma ORM, and PostgreSQL, enabling organizations to manage financial operations, teams, and accounting records. Implemented accounting workflows for GST transactions, Credit Notes, Debit Notes, and Cash, Bank, and Journal Vouchers, along with financial reporting modules such as Trial Balance and Balance Sheet. Integrated Better Auth for secure authentication and company-specific data isolation.",
    tech: ["NextJS", "Node.js", "Prisma", "Tailwind CSS", "Better Auth"],
    category: "Web App",
    type: "Company Project",
    type_icon: Lock,
  },
  {
    id: 3,
    title: "Budget Tracker",
    description:
      "Developed a personal budget management application with individual user authentication, allowing users to create category-based budgets, assign spending limits, and track expenses against allocated budgets. Implemented interactive monthly charts and spending analytics to visualize financial activity and help users monitor their budget utilization.",
    tech: ["React", "Node.js", "TypeScript", "Drizzle", "Clerk"],
    category: "Web App",
    type: "Personal Project",
    type_icon: LockOpen,
  },
  {
    id: 4,
    title: "Bank Management System",
    description:
      "Developed a comprehensive Bank Management System in C++ featuring 5+ menu-driven options for user and administrative operations. Applied object-oriented programming with dedicated classes for different banking entities, implemented file handling for persistent data storage, and integrated error-handling mechanisms to improve reliability and maintainability.",
    tech: ["C++"],
    category: "Command Line App",
    type: "Personal Project",
    type_icon: LockOpen,
  },
  {
    id: 5,
    title: "Todo List",
    description:
      "Built a task management application using Next.js and Drizzle ORM, enabling users to efficiently create, manage, and delete todo items. Implemented date-wise task organization and interactive chart visualizations to provide an overview of daily task activity and productivity.",
    tech: ["NextJS", "Typescript", "Rechart", "Drizzle"],
    category: "Command Line App",
    type: "Personal Project",
    type_icon: LockOpen,
  },
];
