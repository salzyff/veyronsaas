export type ProjectStatus =
  | "client-project"
  | "internal-product"
  | "concept-demonstration";

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  services: string[];
  status: ProjectStatus;
  image?: string;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  description: string;
  projects: PortfolioItem[];
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "school-cbt-platform",
    title: "School CBT Platform",
    description:
      "A computer-based testing platform for secondary schools, handling exam delivery, automated grading and result publishing.",
    services: ["Responsive web applications", "Custom software"],
    status: "concept-demonstration",
  },
  {
    id: "pan-african-innovation-platform",
    title: "Pan-African Innovation Platform",
    description:
      "A continental platform connecting innovators, investors and programmes across African markets, with regional directories and opportunity listings.",
    services: ["Corporate websites", "Digital Experiences"],
    status: "concept-demonstration",
  },
  {
    id: "agribusiness-website",
    title: "Agribusiness Website",
    description:
      "A corporate website for a farming and agribusiness operation, presenting operations, produce and supply chain information.",
    services: ["Business websites", "Corporate websites"],
    status: "concept-demonstration",
  },
  {
    id: "food-brand-website",
    title: "Food Brand Website",
    description:
      "A brand-focused website for a food product line, combining editorial storytelling with e-commerce readiness.",
    services: ["Landing pages", "E-commerce Solutions"],
    status: "concept-demonstration",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "client-projects",
    title: "Client Projects",
    description:
      "Projects delivered for verified clients. None are currently available for public showcase.",
    projects: [],
  },
  {
    id: "internal-products",
    title: "Internal Products",
    description:
      "Products developed and operated by VAYRON Technologies. None are currently available for public showcase.",
    projects: [],
  },
  {
    id: "concept-demonstrations",
    title: "Concept Projects / Demonstrations",
    description:
      "Concept explorations created to demonstrate capability. These are not live client work.",
    projects: PORTFOLIO.filter((p) => p.status === "concept-demonstration"),
  },
];

export const POTENTIAL_PROJECTS = [
  "Klasora — school CBT platform",
  "ONE AFRICA — pan-African innovation platform",
  "Natsinta Farms — business website",
  "Blaykik — food brand website",
];
