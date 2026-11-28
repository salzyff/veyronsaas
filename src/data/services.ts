export interface ServiceItem {
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  summary: string;
  items: ServiceItem[];
}

export const SERVICES: ServiceCategory[] = [
  {
    id: "digital-experiences",
    title: "Digital Experiences",
    summary:
      "Websites and web applications designed to represent your business with clarity and precision — built to perform, not just to look good.",
    items: [
      {
        title: "Business websites",
        description: "Professional online presences for established businesses and consultancies.",
      },
      {
        title: "Corporate websites",
        description: "Enterprise-grade sites for organisations operating across multiple markets.",
      },
      {
        title: "Landing pages",
        description: "Focused, conversion-oriented pages for campaigns and product launches.",
      },
      {
        title: "Website redesigns",
        description: "Strategic refreshes of existing sites to improve performance and perception.",
      },
      {
        title: "Responsive web applications",
        description: "Browser-based software that works flawlessly on any device.",
      },
    ],
  },
  {
    id: "e-commerce",
    title: "E-commerce Solutions",
    summary:
      "Online stores and product experiences built to sell, with reliable checkout, inventory and order handling.",
    items: [
      {
        title: "Online stores",
        description: "Secure, scalable storefronts for product-led businesses.",
      },
      {
        title: "Product catalogues",
        description: "Structured product presentations with filtering and search.",
      },
      {
        title: "Payment integrations",
        description: "Reliable payment processing connected to your banking and fulfilment workflows.",
      },
      {
        title: "Inventory and order management",
        description: "Systems to track stock, orders and fulfilment in one place.",
      },
    ],
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Business Systems",
    summary:
      "Custom software and automation that removes manual work, so your team can focus on the business.",
    items: [
      {
        title: "Business process automation",
        description: "Automate repetitive workflows across your organisation.",
      },
      {
        title: "Custom software",
        description: "Bespoke tools built around how your business actually operates.",
      },
      {
        title: "AI-powered business workflows",
        description: "Practical AI applied to real business processes — not hype.",
      },
      {
        title: "Internal dashboards and management systems",
        description: "Centralised views of operations, performance and team activity.",
      },
    ],
  },
  {
    id: "technology-support",
    title: "Technology Support",
    summary:
      "Ongoing care for your digital assets so they stay fast, secure and online.",
    items: [
      {
        title: "Website maintenance",
        description: "Regular updates, security checks and content management.",
      },
      {
        title: "Performance optimisation",
        description: "Faster load times and smoother experiences for your visitors.",
      },
      {
        title: "Technical support",
        description: "Direct access to the team that built your technology.",
      },
      {
        title: "Hosting and deployment assistance",
        description: "Reliable hosting setup and deployment pipelines.",
      },
    ],
  },
];

export const SERVICE_OVERVIEW = [
  {
    id: "digital-experiences",
    title: "Digital Experiences",
    tagline: "Websites and web applications built for growth.",
  },
  {
    id: "e-commerce",
    title: "E-commerce Solutions",
    tagline: "Online stores that sell, securely and reliably.",
  },
  {
    id: "intelligent-systems",
    title: "Intelligent Business Systems",
    tagline: "Automation and software that remove manual work.",
  },
  {
    id: "technology-support",
    title: "Technology Support",
    tagline: "Ongoing care for your digital assets.",
  },
];
