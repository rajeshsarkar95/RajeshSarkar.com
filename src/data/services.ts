import { SERVICE_VALUES } from "@/data/service-options";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  cardTitle: string;
  cardDescription: string;
  description: string;
  intro: string;
  sections: { title: string; body: string }[];
  benefits: string[];
  technologies: string[];
  projectIds: string[];
  process: { title: string; description: string }[];
  faqs: ServiceFaq[];
  formService: string;
  icon: string;
  accentColor: string;
  accentBg: string;
}

const sharedProcess = [
  {
    title: "Understand the scope",
    description:
      "Discuss users, existing systems, priorities, constraints, and what a useful first release needs to accomplish.",
  },
  {
    title: "Plan the implementation",
    description:
      "Agree on the core flows, technical approach, milestones, and the information needed before development starts.",
  },
  {
    title: "Build and review",
    description:
      "Develop in clear increments, test important journeys, and review progress against the agreed scope.",
  },
  {
    title: "Launch and improve",
    description:
      "Prepare the deployment, check the live experience, and identify follow-up improvements from real use.",
  },
];

export const SERVICE_PAGES: ServiceDetail[] = [
  {
    slug: "web-development",
    title: "Web Development Services",
    cardTitle: "Website Development",
    cardDescription:
      "Responsive business, education, and e-commerce websites built around real visitor needs.",
    description:
      "Website development by Rajesh Sarkar: responsive, accessible websites and web experiences built with React, Next.js, and modern web standards.",
    intro:
      "Rajesh Sarkar plans and builds responsive websites for organizations that need a clear, maintainable web presence. Projects can range from a focused landing page to a multi-page business or educational website, with content structure and technical SEO considered from the start.",
    sections: [
      {
        title: "Designed for the job the website needs to do",
        body:
          "Start with the audience and the action a page should support. A school site may need clear admissions and academic information; a business site may need service explanations and a straightforward inquiry path. The information architecture, mobile layouts, and calls to action follow those needs rather than a generic template.",
      },
      {
        title: "Technical foundations that are easy to extend",
        body:
          "Semantic HTML, responsive layouts, optimized images, accessible controls, and route-specific metadata form a practical baseline. Search visibility depends on useful content and ongoing promotion as well as technical setup, so no ranking or traffic outcome is promised.",
      },
    ],
    benefits: [
      "Responsive layouts for mobile, tablet, and desktop",
      "Clear page hierarchy and practical internal navigation",
      "Page-specific titles, descriptions, and canonical URLs",
      "Maintainable components and a handover-friendly codebase",
      "Optional redesign, content migration, and ongoing maintenance scope",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Next/Image"],
    projectIds: ["ar-public-school", "pathology"],
    process: sharedProcess,
    faqs: [
      {
        question: "What kinds of websites can you build?",
        answer:
          "The scope can include business and corporate sites, landing pages, portfolios, educational websites, and e-commerce frontends. The right approach depends on the content, integrations, and people who will maintain the site.",
      },
      {
        question: "Can an existing website be redesigned?",
        answer:
          "Yes. A redesign can begin with a review of the current content, accessibility, mobile experience, performance, and conversion paths, followed by a scoped implementation plan.",
      },
      {
        question: "Do you guarantee Google rankings?",
        answer:
          "No. Technical SEO can make pages easier to crawl and understand, but rankings depend on many factors outside a developer's control. There are no guaranteed positions or traffic results.",
      },
    ],
    formService: SERVICE_VALUES.website,
    icon: "web-app",
    accentColor: "text-sky-400",
    accentBg: "bg-sky-400/10 border-sky-400/20 text-sky-400",
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Web Development",
    cardTitle: "Full Stack Development",
    cardDescription:
      "Connected frontend, backend, data, and integration work for web products.",
    description:
      "Full stack web development from Rajesh Sarkar using React, Next.js, Node.js, Express, TypeScript, and databases for connected web products.",
    intro:
      "Rajesh Sarkar develops web applications across the interface, server, and data layers. A full-stack engagement can help a team move from separate screens and endpoints to one cohesive product with clear responsibilities and reliable user flows.",
    sections: [
      {
        title: "One product across the full stack",
        body:
          "Frontend routes, server-side validation, API contracts, database access, and deployment concerns need to fit together. Planning these boundaries early reduces duplicated rules and helps make changes safer as requirements evolve.",
      },
      {
        title: "Choose the stack for the constraints",
        body:
          "React and Next.js can support interactive interfaces and server-rendered routes; Node.js and Express can serve application APIs; TypeScript can make contracts more explicit. MongoDB or a relational database should be selected around the shape and consistency requirements of the data.",
      },
    ],
    benefits: [
      "A consistent implementation across UI, API, and data layers",
      "Typed interfaces and validation at application boundaries",
      "Authentication and role-aware flows scoped to project needs",
      "Responsive user interfaces and reusable components",
      "Incremental delivery with reviewable milestones",
    ],
    technologies: ["MERN", "React.js", "Next.js", "Node.js", "Express.js", "TypeScript"],
    projectIds: ["pathology", "School-Management"],
    process: sharedProcess,
    faqs: [
      {
        question: "What does full-stack development include?",
        answer:
          "It can include frontend pages, backend APIs, data modeling, authentication flows, integration work, testing, and deployment coordination. The exact scope is agreed before work begins.",
      },
      {
        question: "Do you work with the MERN stack?",
        answer:
          "Yes. MongoDB, Express, React, and Node.js are part of the portfolio's technology focus. Next.js and TypeScript are also used where they fit the application.",
      },
      {
        question: "Can you add features to an existing application?",
        answer:
          "Yes, after reviewing the codebase, current architecture, test coverage, and deployment process. That review helps identify dependencies and estimate a safe first change.",
      },
    ],
    formService: SERVICE_VALUES.fullStack,
    icon: "custom-software",
    accentColor: "text-yellow-400",
    accentBg: "bg-yellow-400/10 border-yellow-400/20 text-yellow-400",
  },
  {
    slug: "software-development",
    title: "Software Development Services",
    cardTitle: "Software Development",
    cardDescription:
      "Plan and build software around defined users, business rules, integrations, and release goals.",
    description:
      "Software development services from Rajesh Sarkar for web applications, internal tools, API integrations, and product improvements.",
    intro:
      "Rajesh Sarkar provides software development for teams that need a web product, an internal tool, or a focused improvement to an existing application. Work begins with the users, business rules, operating constraints, and outcome the software should support.",
    sections: [
      {
        title: "Clarify the problem before selecting a solution",
        body:
          "Document who uses the software, what they need to accomplish, where the current workflow breaks down, and which systems must connect. This helps compare custom development with an existing product or a smaller process change.",
      },
      {
        title: "Keep delivery and ownership understandable",
        body:
          "Agree on scope, acceptance checks, access to environments, and ownership of deployment and support. Build and review changes in increments so decisions and trade-offs remain visible throughout the project.",
      },
    ],
    benefits: [
      "Requirements tied to users and measurable outcomes",
      "Technical approach chosen to fit the constraints",
      "API, data, and user-interface needs considered together",
      "Milestones and open assumptions made explicit",
      "Handover and ongoing ownership discussed before launch",
    ],
    technologies: ["TypeScript", "React", "Next.js", "Node.js", "MongoDB", "REST APIs"],
    projectIds: ["pathology", "School-Management"],
    process: sharedProcess,
    faqs: [
      {
        question: "What software projects can you take on?",
        answer:
          "The main focus is web software: business and education applications, SaaS features, APIs, internal tools, and integrations. Project fit depends on the requirements and delivery constraints.",
      },
      {
        question: "Can you help define the project before development?",
        answer:
          "Yes. A discovery discussion can clarify users, workflows, priorities, dependencies, and unknowns before a development estimate is prepared.",
      },
      {
        question: "How do you handle changes in requirements?",
        answer:
          "Changes are reviewed for their effect on scope, schedule, and dependencies, then agreed before implementation. Small increments make it easier to adjust based on feedback.",
      },
    ],
    formService: SERVICE_VALUES.softwareDevelopment,
    icon: "custom-software",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-400/10 border-violet-400/20 text-violet-400",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    cardTitle: "Custom Software",
    cardDescription:
      "Purpose-built web applications for specific operational and customer workflows.",
    description:
      "Custom software development by Rajesh Sarkar for web-based business workflows, internal tools, and purpose-built applications.",
    intro:
      "When a generic tool does not match the way a team works, custom software can bring its important workflows into one purpose-built application. Rajesh Sarkar scopes the users, permissions, information, and operational constraints before recommending what to build.",
    sections: [
      {
        title: "Model the workflow before the interface",
        body:
          "Begin by identifying who uses the system, what they need to do, which records they work with, and where approvals or handoffs occur. This helps avoid building a polished interface around unclear rules.",
      },
      {
        title: "Make business rules visible and maintainable",
        body:
          "A custom application may include dashboards, admin tools, APIs, and role-aware workflows. CRM- or ERP-style requirements can be discussed as part of discovery; integrations, data migration, and compliance constraints need to be confirmed for each project.",
      },
    ],
    benefits: [
      "Workflows shaped around actual users and business rules",
      "Explicit roles, permissions, and server-side validation",
      "Interfaces that can evolve as requirements change",
      "Integration and data migration scope identified early",
      "An incremental first release instead of an unbounded build",
    ],
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "MySQL"],
    projectIds: ["School-Management", "pathology"],
    process: sharedProcess,
    faqs: [
      {
        question: "What is custom software development?",
        answer:
          "It is software designed around a particular organization's requirements rather than a one-size-fits-all product. A project can be a web application, a staff tool, or a set of integrations, depending on the problem.",
      },
      {
        question: "Can you build CRM or ERP software?",
        answer:
          "CRM- or ERP-style workflows can be scoped as custom web software. The records, user roles, integrations, and reporting needs should be defined during discovery before estimating the work.",
      },
      {
        question: "How is project scope estimated?",
        answer:
          "An estimate follows an initial discussion of required outcomes, users, integrations, data, and constraints. Unknowns are called out rather than hidden inside a fixed promise.",
      },
    ],
    formService: SERVICE_VALUES.customSoftware,
    icon: "custom-software",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-400/10 border-violet-400/20 text-violet-400",
  },
  {
    slug: "saas-development",
    title: "SaaS Application Development",
    cardTitle: "SaaS Development",
    cardDescription:
      "Plan and build subscription software with clear account, access, and product boundaries.",
    description:
      "SaaS application development with Rajesh Sarkar, covering product workflows, account access, dashboards, APIs, and maintainable web architecture.",
    intro:
      "A SaaS product is more than a sign-in screen and a dashboard. Rajesh Sarkar helps scope the core customer workflow, account boundaries, permissions, operational needs, and first release so the product can be built in understandable increments.",
    sections: [
      {
        title: "Define the product boundaries early",
        body:
          "Discovery should clarify whether data is shared or tenant-specific, how users join an account, which roles exist, and what happens when access changes. Billing, analytics, notifications, and integrations can then be prioritized against the product's actual launch needs.",
      },
      {
        title: "Build for operation as well as launch",
        body:
          "A sustainable SaaS foundation includes input validation, authorization checks, useful error states, and a data model that can be reviewed as the product grows. Multi-tenant isolation and payment requirements should be explicitly designed and tested rather than assumed from a framework choice.",
      },
    ],
    benefits: [
      "Product scope organized around a clear first release",
      "Account and role workflows planned before implementation",
      "API and data boundaries considered together",
      "Integrations prioritized to match real user journeys",
      "A foundation that can be measured and extended",
    ],
    technologies: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "REST APIs"],
    projectIds: [],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you build a multi-tenant SaaS product?",
        answer:
          "Multi-tenant applications can be scoped, with tenant data boundaries and authorization treated as core design requirements. The right storage and isolation model depends on the product's risk and operational needs.",
      },
      {
        question: "Can you integrate subscriptions or payment providers?",
        answer:
          "Payment integration can be included after the provider, subscription rules, and required billing states are agreed. Credentials and production account setup remain with the product owner.",
      },
      {
        question: "Can a SaaS product be delivered in phases?",
        answer:
          "Yes. A first release can focus on the primary user workflow and essential administration, with later integrations and features planned from validated needs.",
      },
    ],
    formService: SERVICE_VALUES.saas,
    icon: "saas",
    accentColor: "text-blue-400",
    accentBg: "bg-blue-400/10 border-blue-400/20 text-blue-400",
  },
  {
    slug: "ai-development",
    title: "AI Application Development",
    cardTitle: "AI Development",
    cardDescription:
      "Integrate AI APIs into useful web workflows with attention to validation and failure states.",
    description:
      "AI development and API integration by Rajesh Sarkar for chat experiences, generative workflows, retrieval features, and web applications.",
    intro:
      "Rajesh Sarkar builds web experiences that connect AI model APIs to a specific user task. The starting point is the workflow and the information the feature can safely use—not adding a model call where conventional software is a better fit.",
    sections: [
      {
        title: "Useful AI features need product and engineering guardrails",
        body:
          "A chatbot, assistant, or automation should have a defined scope, appropriate context, output validation, timeouts, and a clear response when a provider is unavailable. Sensitive credentials stay server-side, and users should understand what the feature can and cannot do.",
      },
      {
        title: "Choose integrations based on the task",
        body:
          "Gemini and OpenAI API integrations, retrieval-augmented generation, and agent-like workflows can be evaluated against the data, latency, cost, and review needs of a project. Human review and access control matter when an output can trigger consequential actions.",
      },
    ],
    benefits: [
      "A use case and success measure defined before model selection",
      "Server-side handling for provider credentials",
      "Validated outputs and explicit error states",
      "Context and data access scoped to the application",
      "Latency and usage considered in the implementation",
    ],
    technologies: ["Gemini API", "OpenAI API", "Node.js", "Next.js", "TypeScript", "RAG"],
    projectIds: ["chatsphere"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you integrate Gemini or OpenAI into a website?",
        answer:
          "Yes. An integration can connect a server-side API route to a user-facing feature. The model, data access, security, and fallback behavior should be chosen for the use case.",
      },
      {
        question: "Can you build an AI chatbot or agent?",
        answer:
          "Chat and agent-style workflows can be scoped for a defined task. Tool permissions, data boundaries, human review, and failure handling should be designed before enabling actions.",
      },
      {
        question: "Will AI always return correct answers?",
        answer:
          "No. Model output can be incomplete or incorrect. Applications should validate outputs, communicate limitations, and use human review for decisions that need it.",
      },
    ],
    formService: SERVICE_VALUES.ai,
    icon: "custom-software",
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-400/10 border-emerald-400/20 text-emerald-400",
  },
  {
    slug: "school-management-software",
    title: "School Management Software Development",
    cardTitle: "Education Software",
    cardDescription:
      "School websites and management workflows designed around staff, students, and families.",
    description:
      "School management software and educational website development by Rajesh Sarkar, with project experience in school administration and student workflows.",
    intro:
      "Educational software works best when routine tasks are clear for the people who use it. Rajesh Sarkar develops school-focused web experiences and management workflows with attention to staff needs, student information, permissions, and the realities of day-to-day administration.",
    sections: [
      {
        title: "Start from the school's actual workflow",
        body:
          "The initial scope can cover public-facing information, admissions journeys, student administration, or internal communication. Each school has different roles and policies, so records, access rules, and migration needs should be agreed with the institution before implementation.",
      },
      {
        title: "Keep sensitive information in the right places",
        body:
          "Student and family information needs careful access boundaries. A project should define who can see or change each record, how changes are validated, and how administrators review the system before launch.",
      },
    ],
    benefits: [
      "Scope based on the school's current processes",
      "Role-aware access for administrative workflows",
      "Responsive pages for staff and families",
      "Project phases that can be reviewed with stakeholders",
      "Clear distinction between public website content and private records",
    ],
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "TypeScript", "REST APIs"],
    projectIds: ["School-Management", "ar-public-school"],
    process: sharedProcess,
    faqs: [
      {
        question: "What school workflows can be included?",
        answer:
          "Possible scope includes admissions information, student and staff administration, communication, and management dashboards. The institution's process and data policies determine which modules are appropriate.",
      },
      {
        question: "Can you build a school website and management system?",
        answer:
          "Both public-facing websites and private management applications can be discussed. They have different audiences and access requirements, so they should be scoped as distinct parts of a project.",
      },
      {
        question: "Can you migrate existing school records?",
        answer:
          "Migration can be assessed after reviewing the source format, data quality, privacy requirements, and validation process. It should not be assumed until those details are understood.",
      },
    ],
    formService: SERVICE_VALUES.education,
    icon: "web-app",
    accentColor: "text-sky-400",
    accentBg: "bg-sky-400/10 border-sky-400/20 text-sky-400",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Website Development",
    cardTitle: "E-commerce Development",
    cardDescription:
      "Commerce experiences with product discovery, order flows, and administration in scope.",
    description:
      "E-commerce website development by Rajesh Sarkar for product catalogs, shopping journeys, payment integrations, and order workflows.",
    intro:
      "Rajesh Sarkar builds e-commerce web experiences around the products, customers, and fulfillment process a business actually has. The project scope can include responsive product discovery, cart and checkout journeys, order administration, and integrations selected with the business owner.",
    sections: [
      {
        title: "Make the buying journey understandable",
        body:
          "Useful commerce pages help shoppers find products, understand what they are buying, and complete a purchase without confusing steps. Product data, availability, shipping rules, payment-provider behavior, and order updates need to be designed as one flow.",
      },
      {
        title: "Give operators the tools they need",
        body:
          "An administrative workflow can cover catalog updates and order review. Payment credentials, refund rules, inventory processes, taxes, and legal requirements vary by business and provider, so those details are confirmed during discovery.",
      },
    ],
    benefits: [
      "Mobile-friendly product and category pages",
      "Checkout and order states planned as complete flows",
      "Administrative tasks considered alongside the storefront",
      "Payment and shipping integrations scoped to the business",
      "Performance and metadata for important product routes",
    ],
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "Stripe integration", "TypeScript"],
    projectIds: ["shopverse"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you build a custom online store?",
        answer:
          "Yes. A custom storefront can be scoped around the catalog, customer journey, and business operations. The right platform depends on product complexity and who will manage it.",
      },
      {
        question: "Can you connect a payment provider?",
        answer:
          "Payment integration can be included after the provider, supported regions, transaction states, and account requirements are confirmed. The merchant owns provider credentials and settlement settings.",
      },
      {
        question: "Can you improve an existing online store?",
        answer:
          "An existing store can be reviewed for its navigation, mobile usability, checkout flow, performance, and integration constraints before prioritizing changes.",
      },
    ],
    formService: SERVICE_VALUES.ecommerce,
    icon: "ecommerce",
    accentColor: "text-amber-400",
    accentBg: "bg-amber-400/10 border-amber-400/20 text-amber-400",
  },
  {
    slug: "api-development",
    title: "API Development and Integration",
    cardTitle: "API Development",
    cardDescription:
      "REST APIs, application integrations, and data flows designed for dependable clients.",
    description:
      "API development and integration by Rajesh Sarkar, including REST and GraphQL services, validation, access control, and web application connections.",
    intro:
      "An API is a product boundary: its request and response shapes, permissions, and failure behavior affect every client that depends on it. Rajesh Sarkar designs and integrates APIs for web applications with those contracts in mind.",
    sections: [
      {
        title: "Make contracts predictable",
        body:
          "Define resources, validation rules, authentication, pagination, and error responses before clients depend on them. For GraphQL or REST, the interface should expose the data a client needs without making access control an afterthought.",
      },
      {
        title: "Integrate with safe failure behavior",
        body:
          "Third-party APIs can be slow, unavailable, or return unexpected data. Integration work should consider timeouts, retries where safe, secret handling, input validation, and useful operational logs.",
      },
    ],
    benefits: [
      "Consistent request validation and error responses",
      "Access checks at the server boundary",
      "REST or GraphQL selected for client requirements",
      "External integrations scoped with timeout and failure behavior",
      "API changes reviewed against their existing consumers",
    ],
    technologies: ["Node.js", "Express.js", "REST", "GraphQL", "TypeScript", "MongoDB"],
    projectIds: ["pathology", "School-Management"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you create a REST API for an existing frontend?",
        answer:
          "Yes. The current frontend, data model, authentication approach, and expected traffic should be reviewed to design an API contract that fits the application.",
      },
      {
        question: "Can you integrate a third-party API?",
        answer:
          "Integration work can include server-side credentials, request validation, timeouts, and handling provider errors. API documentation and account access are needed to scope it.",
      },
      {
        question: "Do you support GraphQL as well as REST?",
        answer:
          "Both are in the technology scope. The choice depends on client needs, data relationships, caching, and the team's ability to operate the API.",
      },
    ],
    formService: SERVICE_VALUES.api,
    icon: "api",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-400/10 border-violet-400/20 text-violet-400",
  },
  {
    slug: "custom-website-development",
    title: "Custom Website Development",
    cardTitle: "Custom Websites",
    cardDescription:
      "Bespoke, content-led websites designed around an organization's audience and goals.",
    description:
      "Custom website development by Rajesh Sarkar for businesses and institutions that need a considered, responsive web presence.",
    intro:
      "A custom website should make an organization's offer and next steps easy to understand. Rajesh Sarkar plans the content structure, page patterns, mobile experience, and inquiry flows around the real audience rather than forcing the site into a generic layout.",
    sections: [
      {
        title: "Purpose-built page structure",
        body:
          "Start with the questions visitors bring to the site, the evidence they need, and the action that should follow. The page hierarchy and reusable components should support those goals while leaving room for the content owner to keep information current.",
      },
      {
        title: "A usable, crawlable foundation",
        body:
          "Semantic markup, accessible interactions, responsive image delivery, and route-specific metadata help users and crawlers understand the site. Search results still depend on original content, authority, competition, and other external factors.",
      },
    ],
    benefits: [
      "Page structure based on visitor needs",
      "Responsive UI and accessible interaction patterns",
      "Original component styling instead of a forced template",
      "Canonical URLs and metadata for the routes being published",
      "Optional CMS or content handoff planning",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    projectIds: ["ar-public-school"],
    process: sharedProcess,
    faqs: [
      {
        question: "How is a custom website different from a template?",
        answer:
          "A custom build can tailor page structure and interactions to the project. A template can be more appropriate when standard publishing needs matter more than bespoke behavior. The trade-offs should be compared against maintenance and content needs.",
      },
      {
        question: "Can the website include several page types?",
        answer:
          "Yes. Page types and content relationships should be mapped before implementation so navigation and shared components remain understandable.",
      },
      {
        question: "Will custom development automatically improve SEO?",
        answer:
          "No. Custom code can support crawlable routes, metadata, and performance work, but it does not guarantee search rankings. Useful content and authority also matter.",
      },
    ],
    formService: SERVICE_VALUES.customWebsite,
    icon: "web-app",
    accentColor: "text-sky-400",
    accentBg: "bg-sky-400/10 border-sky-400/20 text-sky-400",
  },
  {
    slug: "mern-stack-development",
    title: "MERN Stack Development",
    cardTitle: "MERN Stack",
    cardDescription:
      "MongoDB, Express, React, and Node.js application development with connected API and UI layers.",
    description:
      "MERN stack application development by Rajesh Sarkar using MongoDB, Express, React, and Node.js for full-stack web products.",
    intro:
      "Rajesh Sarkar builds applications with the MERN stack when JavaScript across the client and server fits the product and team. Data modeling, API boundaries, permissions, and user-facing flows are planned together rather than treated as separate tasks.",
    sections: [
      {
        title: "Connect the data model to the user journey",
        body:
          "MongoDB documents should reflect the reads, writes, and relationships the product needs. Express endpoints validate inputs and authorize operations; React interfaces communicate useful states to the user when work succeeds or fails.",
      },
      {
        title: "Make application boundaries testable",
        body:
          "Separate request validation, application logic, data access, and UI state to keep changes reviewable. TypeScript, API tests, and role-aware checks can be included where they fit the existing stack and delivery scope.",
      },
    ],
    benefits: [
      "One JavaScript ecosystem across major application layers",
      "Explicit API contracts and request validation",
      "Database structure considered alongside feature requirements",
      "Responsive React interfaces with useful loading and error states",
      "Incremental feature delivery and review",
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "TypeScript"],
    projectIds: ["pathology", "School-Management"],
    process: sharedProcess,
    faqs: [
      {
        question: "What does MERN stand for?",
        answer:
          "MERN refers to MongoDB, Express.js, React, and Node.js, a common JavaScript-based web application stack.",
      },
      {
        question: "Can TypeScript be used with MERN?",
        answer:
          "Yes. TypeScript can be applied to frontend and backend code, with shared API contracts where appropriate. The migration scope depends on the existing project.",
      },
      {
        question: "Is MERN right for every application?",
        answer:
          "No single stack suits every data or operating requirement. Database consistency, team expertise, integrations, hosting, and maintenance needs should guide the choice.",
      },
    ],
    formService: SERVICE_VALUES.mern,
    icon: "custom-software",
    accentColor: "text-yellow-400",
    accentBg: "bg-yellow-400/10 border-yellow-400/20 text-yellow-400",
  },
  {
    slug: "react-development",
    title: "React.js Development",
    cardTitle: "React Development",
    cardDescription:
      "Component-driven frontend development for interactive product and dashboard experiences.",
    description:
      "React.js frontend development by Rajesh Sarkar for accessible, responsive interfaces, dashboards, and application user flows.",
    intro:
      "React is useful when an interface has reusable components and interactive states that benefit from a clear UI model. Rajesh Sarkar builds React frontends with attention to accessibility, responsive behavior, data loading, and integration with the application's APIs.",
    sections: [
      {
        title: "Build components around meaningful reuse",
        body:
          "A component system should make repeated interface patterns easier to maintain without hiding important page-level behavior. Identify shared forms, navigation, tables, and feedback states, then design them for the product's actual users.",
      },
      {
        title: "Treat loading and failure as part of the interface",
        body:
          "Application screens depend on data and user actions. Empty, loading, validation, success, and failure states are part of the feature—not details to add after the happy path. Keyboard behavior and mobile layouts matter throughout.",
      },
    ],
    benefits: [
      "Reusable UI patterns aligned to product workflows",
      "Frontend implementation from agreed Figma designs and assets",
      "Responsive layouts and accessible controls",
      "Clear component and state boundaries",
      "API integration with explicit loading and error states",
      "Performance work guided by observed bottlenecks",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Redux", "REST APIs"],
    projectIds: ["pathology", "School-Management"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you build a React dashboard?",
        answer:
          "Yes. Dashboard scope should identify its users, data sources, permissions, and key tasks before selecting charts, tables, and filters.",
      },
      {
        question: "Can you improve an existing React application?",
        answer:
          "Yes, after reviewing the code, dependencies, state patterns, and tests. An incremental improvement plan reduces the risk of an unnecessary rewrite.",
      },
      {
        question: "Do React sites need a framework?",
        answer:
          "It depends on routing, rendering, data, and deployment needs. A focused client app may need a different setup than a public site with server-rendered content.",
      },
    ],
    formService: SERVICE_VALUES.react,
    icon: "web-app",
    accentColor: "text-sky-400",
    accentBg: "bg-sky-400/10 border-sky-400/20 text-sky-400",
  },
  {
    slug: "nextjs-development",
    title: "Next.js Development",
    cardTitle: "Next.js Development",
    cardDescription:
      "React applications using Next.js routing and rendering features where they fit the product.",
    description:
      "Next.js development by Rajesh Sarkar for React applications, content-led sites, server-rendered routes, and full-stack web features.",
    intro:
      "Next.js provides routing and rendering options for React applications. Rajesh Sarkar uses those capabilities based on content, data freshness, user access, and deployment needs—not as a blanket promise of speed or rankings.",
    sections: [
      {
        title: "Choose rendering per user and data need",
        body:
          "Static output works for content that can be published ahead of time; server rendering can suit requests needing fresh server-side data; client rendering supports highly interactive authenticated flows. A project may combine these patterns across routes.",
      },
      {
        title: "Keep the route and metadata model clear",
        body:
          "App Router layouts and route-level metadata can support canonical URLs, social previews, and structured data. Those features need correct page content and deployment configuration to be useful.",
      },
    ],
    benefits: [
      "File-based routing and shared layouts",
      "Rendering choices matched to the route's data",
      "Route-specific metadata and social previews",
      "Image optimization through the Next.js image pipeline",
      "Typed React components and server/client boundaries",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Next/Image", "Tailwind CSS"],
    projectIds: ["ar-public-school", "pathology"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you build a site with the Next.js App Router?",
        answer:
          "Yes. Route organization, server and client component boundaries, metadata, and rendering behavior are scoped to the application.",
      },
      {
        question: "Does using Next.js guarantee a fast website?",
        answer:
          "No. Performance depends on the code shipped to the browser, rendering work, assets, caching, and the page's implementation. Measure before and after changes.",
      },
      {
        question: "Can you migrate a React application to Next.js?",
        answer:
          "A migration can be evaluated by mapping current routes, data dependencies, client state, and deployment behavior. A phased migration is often safer than a blind rewrite.",
      },
    ],
    formService: SERVICE_VALUES.nextjs,
    icon: "web-app",
    accentColor: "text-sky-400",
    accentBg: "bg-sky-400/10 border-sky-400/20 text-sky-400",
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    cardTitle: "AI Chatbots",
    cardDescription:
      "Task-focused chat interfaces with scoped context, clear limitations, and safe fallbacks.",
    description:
      "AI chatbot development by Rajesh Sarkar for web products, using scoped model integrations, input handling, and explicit fallback behavior.",
    intro:
      "A useful chatbot has a defined audience, task, and boundary. Rajesh Sarkar develops web chat experiences that connect to AI APIs while keeping credentials server-side and making it clear when an answer may need verification.",
    sections: [
      {
        title: "Design for the task, not an open-ended demo",
        body:
          "Determine what questions the bot should handle, which information it can use, and what it should do when it is uncertain. A scoped retrieval source or a small set of supported actions is easier to evaluate than an undefined general-purpose assistant.",
      },
      {
        title: "Protect data and communicate uncertainty",
        body:
          "Keep provider credentials out of the browser, validate input, handle timeouts, and avoid sending information the task does not need. Provide a handoff or fallback when an answer is unavailable or must be checked by a person.",
      },
    ],
    benefits: [
      "Defined user intent and out-of-scope behavior",
      "Server-side model API requests",
      "Visible loading, error, and fallback states",
      "Context retrieval scoped to approved sources",
      "Human handoff for unclear or sensitive requests",
    ],
    technologies: ["Gemini API", "OpenAI API", "Next.js", "Node.js", "TypeScript"],
    projectIds: [],
    process: sharedProcess,
    faqs: [
      {
        question: "Can a chatbot answer questions about company documents?",
        answer:
          "A retrieval feature can be scoped against approved source documents. Access control, freshness, citations or source display, and data retention need to be designed for the use case.",
      },
      {
        question: "Can the bot hand a conversation to a person?",
        answer:
          "A human handoff can be included if the project defines where a request goes and what context can safely be shared.",
      },
      {
        question: "Can chatbot responses be guaranteed accurate?",
        answer:
          "No. Model responses can be wrong. Design for uncertainty, validate outputs, and use human review where accuracy has material consequences.",
      },
    ],
    formService: SERVICE_VALUES.chatbot,
    icon: "custom-software",
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-400/10 border-emerald-400/20 text-emerald-400",
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    cardTitle: "AI Agent Workflows",
    cardDescription:
      "Bounded AI workflows with explicit tool permissions, review steps, and observable outcomes.",
    description:
      "AI agent workflow development by Rajesh Sarkar for bounded tasks, with explicit tools, authorization, review, and failure handling.",
    intro:
      "Agent-like software can plan or invoke tools, which makes permissions and control flow especially important. Rajesh Sarkar scopes the task and allowed actions first, then considers whether an agent is more suitable than a deterministic workflow.",
    sections: [
      {
        title: "Bound the tools an agent can use",
        body:
          "Each tool should have a narrow purpose, validated inputs, and the least access needed. Decide which actions are read-only, which require confirmation, and how to prevent an incorrect model decision from causing an unintended side effect.",
      },
      {
        title: "Make execution inspectable",
        body:
          "Record useful operational outcomes without leaking secrets or unnecessary personal data. Set time and step limits, handle partial failures, and give users a path to review or cancel actions that affect their work.",
      },
    ],
    benefits: [
      "Use-case assessment before selecting an agent pattern",
      "Least-privilege tool interfaces",
      "Human confirmation for sensitive actions",
      "Bounded execution and explicit error handling",
      "Reviewable outcomes and operational visibility",
    ],
    technologies: ["Gemini API", "OpenAI API", "Node.js", "TypeScript", "REST APIs"],
    projectIds: [],
    process: sharedProcess,
    faqs: [
      {
        question: "When is an AI agent appropriate?",
        answer:
          "An agent may fit a task that needs flexible steps across a small set of tools. If the workflow is predictable, a conventional sequence of rules may be easier to test and operate.",
      },
      {
        question: "Can an agent make changes without approval?",
        answer:
          "The permission model should be explicit. High-impact or irreversible actions should generally require a confirmation step appropriate to the risk.",
      },
      {
        question: "How do you limit unexpected agent behavior?",
        answer:
          "Use narrow tool permissions, validated inputs, execution limits, auditable results, and tests for failure paths. These controls reduce risk but cannot guarantee every model output.",
      },
    ],
    formService: SERVICE_VALUES.aiAgent,
    icon: "custom-software",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-400/10 border-violet-400/20 text-violet-400",
  },
  {
    slug: "crm-development",
    title: "Custom CRM Development",
    cardTitle: "CRM Development",
    cardDescription:
      "Customer and sales workflows tailored to the records, roles, and integrations a team needs.",
    description:
      "Custom CRM development by Rajesh Sarkar for customer records, team workflows, role-aware dashboards, and web application integrations.",
    intro:
      "A CRM should reflect how a team qualifies, tracks, and follows up with customer relationships. Rajesh Sarkar can scope a custom CRM-style web application around the records and workflows that matter, and compare that approach with using an established product.",
    sections: [
      {
        title: "Map the relationship lifecycle",
        body:
          "Identify the customer and prospect records, stages, owners, activities, and reports people actually use. Decide which workflow issues come from the current process before translating them into screens and fields.",
      },
      {
        title: "Connect records with role-aware tools",
        body:
          "A custom system may need search, filters, notes, task assignment, imports, or third-party integrations. Define who can access each record and which changes need a history so teams can use the system responsibly.",
      },
    ],
    benefits: [
      "Customer lifecycle and data model defined with stakeholders",
      "Role-aware views and server-side authorization",
      "Dashboards organized around team decisions",
      "Integration and import requirements surfaced early",
      "Custom build compared against off-the-shelf options",
    ],
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "TypeScript", "REST APIs"],
    projectIds: [],
    process: sharedProcess,
    faqs: [
      {
        question: "Should we build a custom CRM or use an existing CRM?",
        answer:
          "Compare workflow fit, integration needs, ownership, user adoption, and total maintenance. A custom build is not automatically a better or less expensive choice.",
      },
      {
        question: "Can a CRM import existing customer data?",
        answer:
          "Imports can be scoped after reviewing data formats, quality, duplicates, and permission rules. A validation and sign-off process should be agreed before migration.",
      },
      {
        question: "Can a CRM connect with other business tools?",
        answer:
          "Integrations are possible when the provider exposes a suitable API or export workflow. Credentials, limits, and synchronization rules are part of discovery.",
      },
    ],
    formService: SERVICE_VALUES.crm,
    icon: "custom-software",
    accentColor: "text-blue-400",
    accentBg: "bg-blue-400/10 border-blue-400/20 text-blue-400",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign Services",
    cardTitle: "Website Redesign",
    cardDescription:
      "Improve an existing website's structure, mobile experience, performance, and inquiry paths.",
    description:
      "Website redesign by Rajesh Sarkar, focused on content structure, responsive usability, performance review, and clear conversion paths.",
    intro:
      "A redesign should improve the parts of the current website that prevent people from understanding, trusting, or using it. Rajesh Sarkar reviews content, navigation, mobile layouts, accessibility, and conversion paths before proposing a focused redesign.",
    sections: [
      {
        title: "Audit before replacing",
        body:
          "Review existing routes, useful content, inbound links, analytics if available, and technical dependencies. Preserve valuable URLs and content where possible; plan redirects for routes that must change.",
      },
      {
        title: "Prioritize improvements by user impact",
        body:
          "Visual consistency matters, but so do readable copy, accessible controls, fast page loads, and an understandable next action. Focus on observed friction rather than assuming a new visual style alone will improve business outcomes.",
      },
    ],
    benefits: [
      "Review of existing content and critical routes",
      "Mobile-first layouts and accessible interactions",
      "Redirect planning when URLs change",
      "Performance and image delivery improvements",
      "Clearer paths to contact or conversion actions",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Next/Image", "Tailwind CSS"],
    projectIds: ["ar-public-school"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you redesign a site without changing its URLs?",
        answer:
          "Often, useful URLs can be preserved. If a route needs to change, plan a permanent redirect and update internal links and the sitemap.",
      },
      {
        question: "Will a redesign increase traffic or conversions?",
        answer:
          "No outcome can be guaranteed. A redesign can address identified usability and technical issues, then performance should be measured after launch against a suitable baseline.",
      },
      {
        question: "Can existing content and images be reused?",
        answer:
          "Yes, after checking that the assets are current, owned or licensed for use, and still match the intended audience and page purpose.",
      },
    ],
    formService: SERVICE_VALUES.redesign,
    icon: "design",
    accentColor: "text-pink-400",
    accentBg: "bg-pink-400/10 border-pink-400/20 text-pink-400",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance and Support",
    cardTitle: "Website Maintenance",
    cardDescription:
      "Plan ongoing updates, dependency checks, backups, and fixes for an existing website.",
    description:
      "Website maintenance and support by Rajesh Sarkar for dependency updates, content fixes, performance checks, and planned improvements.",
    intro:
      "A website needs ongoing care after launch. Maintenance work by Rajesh Sarkar can be scoped around the existing stack and its release process, with clear priorities for updates, fixes, backups, and performance issues.",
    sections: [
      {
        title: "Understand the site before changing it",
        body:
          "Review source access, hosting, dependencies, backups, environment configuration, and the release process. This makes routine updates safer and helps identify risks before production changes are made.",
      },
      {
        title: "Make maintenance measurable",
        body:
          "Agree on what is covered, how requests are prioritized, which environments are available, and how releases are reviewed. No around-the-clock availability or response SLA is implied unless separately agreed in writing.",
      },
    ],
    benefits: [
      "Dependency and framework update planning",
      "Bug fixes and small, scoped improvements",
      "Backup and deployment process review",
      "Performance and broken-route checks",
      "Clear request priorities and agreed support boundaries",
    ],
    technologies: ["Next.js", "React", "Node.js", "Git", "Vercel"],
    projectIds: ["ar-public-school", "pathology"],
    process: sharedProcess,
    faqs: [
      {
        question: "Can you maintain a website you did not build?",
        answer:
          "Yes, subject to access and a review of the codebase, hosting, deployment workflow, and dependencies. The initial review identifies the safe support scope.",
      },
      {
        question: "Does website maintenance include 24/7 support?",
        answer:
          "No. Availability, response times, and service levels need to be agreed explicitly; they are not implied by a maintenance request.",
      },
      {
        question: "Can you handle security and dependency updates?",
        answer:
          "Updates can be reviewed, tested, and deployed through the available process. The specific coverage depends on the stack and project access.",
      },
    ],
    formService: SERVICE_VALUES.maintenance,
    icon: "support",
    accentColor: "text-teal-400",
    accentBg: "bg-teal-400/10 border-teal-400/20 text-teal-400",
  },
];
