export const SERVICE_VALUES = {
  website: "Website development",
  softwareDevelopment: "Software development",
  fullStack: "Full-stack development",
  customSoftware: "Custom software",
  saas: "SaaS application",
  ai: "AI application",
  education: "School or education software",
  ecommerce: "E-commerce website",
  api: "API development or integration",
  customWebsite: "Custom website",
  mern: "MERN stack development",
  react: "React.js development",
  nextjs: "Next.js development",
  chatbot: "AI chatbot development",
  aiAgent: "AI agent development",
  crm: "CRM development",
  redesign: "Website redesign",
  maintenance: "Website maintenance",
  other: "Other / not sure yet",
} as const;

export const SERVICE_OPTIONS: string[] = Object.values(SERVICE_VALUES);
