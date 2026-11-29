
import type {
  Project,
  ProjectCategoryOption,
} from "@/src/types/project";

export const projectCategories = [
  { id: "web", label: "Web Applications" },
  { id: "mobile", label: "Mobile Applications" },
  { id: "desktop", label: "Desktop Applications" },
  { id: "api", label: "APIs & Backend" },
  { id: "other", label: "Other Projects" },
] as const satisfies readonly ProjectCategoryOption[];

export const projects: Project[] = [
  {
    id: "tarahive",
    slug: "tarahive",
    title: "TaraHive",
    subtitle: "Travel Planning and Collaboration Platform",
    description:
      "A travel companion application designed to help users discover destinations, organize itineraries, manage expenses, and collaborate with travel companions.",

    category: "mobile",
    status: "in-progress",
    featured: true,

    thumbnail: "/projects/tarahive/thumbnail.png",
    media: [
      "/projects/tarahive/screenshot-1.png",
      "/projects/tarahive/screenshot-2.png",
      "/projects/tarahive/screenshot-3.png",
    ],

    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],

    features: [
      "Collaborative travel itineraries",
      "Destination discovery",
      "Travel expense management",
      "Room and group management",
      "Emergency assistance",
    ],

    responsibilities: [
      "Designed the application architecture",
      "Developed frontend and backend features",
      "Designed database structures",
      "Implemented REST APIs",
    ],

    startDate: "2025-01-01",
    endDate: null,

    links: {
      github: "https://github.com/example/tarahive",
      documentation: "https://example.com/tarahive",
    },
  },

  {
    id: "portfolio",
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    subtitle: "Developer Portfolio Website",
    description:
      "A personal portfolio website showcasing my projects, technical skills, credentials, and professional journey.",

    category: "web",
    status: "completed",
    featured: true,

    thumbnail: "/projects/portfolio/thumbnail.png",
    media: [
      "/projects/portfolio/home.png",
      "/projects/portfolio/projects.png",
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],

    features: [
      "Project showcase",
      "Credentials section",
      "Responsive design",
      "Dynamic content rendering",
    ],

    responsibilities: [
      "UI/UX design",
      "Frontend development",
      "Component architecture",
    ],

    startDate: "2026-10-01",
    endDate: "2026-11-15",

    links: {
      live: "https://example.com",
      github: "https://github.com/example/portfolio",
    },
  },

  {
    id: "restaurant-management",
    slug: "restaurant-management-system",
    title: "Restaurant Management System",
    subtitle: "Restaurant Ordering and Operations Platform",
    description:
      "A restaurant management platform designed to streamline order processing, menu management, and daily restaurant operations.",

    category: "web",
    status: "in-progress",
    featured: false,

    thumbnail: "/projects/restaurant/thumbnail.png",
    media: [],

    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
    ],

    features: [
      "Order management",
      "Menu management",
      "Inventory management",
      "Sales monitoring",
    ],

    responsibilities: [
      "System architecture",
      "Backend development",
      "Database design",
    ],

    startDate: "2026-09-01",
    endDate: null,

    links: {},
  },

  {
    id: "sample-api",
    slug: "sample-rest-api",
    title: "REST API Service",
    subtitle: "Backend API Development",
    description:
      "A sample REST API project demonstrating backend development, authentication, database management, and API design.",

    category: "api",
    status: "completed",
    featured: false,

    thumbnail: "/projects/api/thumbnail.png",
    media: [],

    technologies: [
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "JWT",
    ],

    features: [
      "JWT authentication",
      "CRUD operations",
      "Request validation",
      "Role-based access control",
    ],

    responsibilities: [
      "API architecture",
      "Authentication implementation",
      "Database integration",
    ],

    startDate: "2026-05-01",
    endDate: "2026-06-15",

    links: {
      github: "https://github.com/example/sample-api",
      documentation: "https://example.com/api-docs",
    },
  },
];
