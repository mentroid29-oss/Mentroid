// src/data/services/services.ts

export type ServiceImage = {
  src: string;
  alt: string;
  credit?: string;
};

export type ServiceCapability = {
  title: string;
  description: string;
};

export type ServiceApplication = {
  title: string;
  description: string;
  outcome?: string;
};

export type ServiceProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type ServiceControl = {
  title: string;
  description: string;
};

export type ServiceWork = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: ServiceImage;
  href?: string;
};

export type ServiceTechnologyGroup = {
  title: string;
  technologies: string[];
};

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceEngagement = {
  number: string;
  title: string;
  description: string;
};

export type ServiceData = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  eyebrow: string;

  hero: {
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image?: ServiceImage;
  };

  capabilities: ServiceCapability[];

  applications: ServiceApplication[];

  process: ServiceProcessStep[];

  controls: ServiceControl[];

  work: ServiceWork[];

  technologies: ServiceTechnologyGroup[];

  industries: string[];

  faqs: ServiceFAQ[];

  engagement: ServiceEngagement[];

  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonText: string;
    href: string;
  };
};

/* ============================================================
   UNSPLASH IMAGES
============================================================ */

const images = {
  aidevelopment: {
    src: "/assets/services/hero/ai-development.webp",
    alt: "Developer working with AI and software code on a computer",
  },

  aiTeam: {
    src: "/assets/services/hero/ai-team.webp",
    alt: "Software development team working together with laptops",
  },

  aichatbotdevelopment: {
    src: "/assets/services/hero/ai-chatbot-development.webp",
    alt: "AI chatbot assistant interface displayed on a smartphone",
  },

  webdevelopment: {
    src: "/assets/services/hero/web-development.webp",
    alt: "Laptop displaying software code in a modern workspace",
  },

  machinelearningdevelopment: {
    src: "/assets/services/hero/ml-development.webp",
    alt: "Technology interface representing artificial intelligence and data",
  },

  aiautomation: {
    src: "/assets/services/hero/ai-automation.webp",
    alt: "Technology team collaborating on a digital workflow",
  },

  aisaasdevelopment: {
    src: "/assets/services/hero/ai-saas-development.webp",
    alt: "Modern laptop workspace for software product development",
  },

  aiconsulting: {
    src: "/assets/services/hero/ai-consulting.webp",
    alt: "Technology team collaborating on a software project",
  },
};

/* ============================================================
   SERVICES
============================================================ */

export const services: Record<string, ServiceData> = {
  /* ==========================================================
     01 — AI DEVELOPMENT
  ========================================================== */

  "ai-development": {
    slug: "ai-development",
    number: "01",
    name: "AI Development",
    shortName: "AI Development",
    eyebrow: "AI DEVELOPMENT",

    hero: {
      title: "We build AI systems that solve real business problems.",
      description:
        "From intelligent assistants and knowledge systems to predictive tools and AI-powered applications, Mentoroid builds practical AI solutions designed around the way your business actually works.",
      primaryCta: "Build with Mentoroid",
      secondaryCta: "Explore capabilities",
      image: images.aidevelopment,
    },

    capabilities: [
      {
        title: "Generative AI",
        description:
          "Build applications that understand, generate and work with text, documents, images and other forms of business data.",
      },
      {
        title: "AI Agents",
        description:
          "Create intelligent systems that can reason through tasks, use tools, access information and take action within defined workflows.",
      },
      {
        title: "RAG Systems",
        description:
          "Connect AI models to trusted business knowledge so responses can be grounded in your own documents, databases and information.",
      },
      {
        title: "Intelligent Applications",
        description:
          "Add AI capabilities directly into products, platforms and internal software instead of keeping intelligence separate from the workflow.",
      },
      {
        title: "Predictive Intelligence",
        description:
          "Use historical and real-time data to identify patterns, predict outcomes and support better business decisions.",
      },
      {
        title: "AI Integration",
        description:
          "Connect AI capabilities with existing software, APIs, databases and operational systems.",
      },
    ],

    applications: [
      {
        title: "AI Knowledge Assistants",
        description:
          "Give teams a faster way to search, understand and work with internal knowledge.",
        outcome: "Faster access to business knowledge",
      },
      {
        title: "Document Intelligence",
        description:
          "Extract, classify, summarize and reason over large volumes of business documents.",
        outcome: "Less manual document processing",
      },
      {
        title: "Recommendation Systems",
        description:
          "Use user behavior, business rules and machine intelligence to deliver more relevant recommendations.",
        outcome: "More personalized experiences",
      },
      {
        title: "Decision Support",
        description:
          "Turn complex business data into useful insights that help teams make better decisions.",
        outcome: "Better operational decisions",
      },
      {
        title: "Intelligent Customer Experiences",
        description:
          "Embed AI into customer-facing products, support systems and digital experiences.",
        outcome: "More responsive customer journeys",
      },
      {
        title: "AI-Powered Internal Tools",
        description:
          "Build private tools that automate knowledge-heavy work across teams.",
        outcome: "Higher team productivity",
      },
    ],

    process: [
      {
        number: "01",
        title: "Understand",
        description:
          "We start with the business problem, users, workflows, data and desired outcome.",
      },
      {
        number: "02",
        title: "Define",
        description:
          "We identify where AI creates genuine value and define the right technical approach.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "We design the product experience, intelligence layer and system architecture together.",
      },
      {
        number: "04",
        title: "Build",
        description:
          "We develop, integrate and test the system around real use cases and measurable requirements.",
      },
      {
        number: "05",
        title: "Deploy",
        description:
          "We move the system into production with the infrastructure, security and monitoring it needs.",
      },
      {
        number: "06",
        title: "Improve",
        description:
          "We monitor performance and continuously improve the system as real users interact with it.",
      },
    ],

    controls: [
      {
        title: "Accuracy",
        description:
          "AI outputs need to be useful and reliable enough for the context in which they are being used.",
      },
      {
        title: "Security",
        description:
          "Sensitive business information should remain protected throughout the system.",
      },
      {
        title: "Scalability",
        description:
          "The architecture should be able to grow with users, data and business requirements.",
      },
      {
        title: "Human Oversight",
        description:
          "Critical workflows can include appropriate human review, approval and intervention.",
      },
      {
        title: "Performance",
        description:
          "AI systems should provide useful results without creating unnecessary latency or infrastructure cost.",
      },
      {
        title: "Maintainability",
        description:
          "The system should remain understandable, measurable and adaptable after launch.",
      },
    ],

    work: [
      {
        title: "AI Knowledge Platform",
        category: "GENERATIVE AI",
        description:
          "An intelligent knowledge experience designed to help teams find and work with business information.",
        tags: ["RAG", "LLMs", "Knowledge AI"],
        image: images.aidevelopment,
      },
      {
        title: "Intelligent Customer Assistant",
        category: "AI APPLICATION",
        description:
          "A conversational system designed to help customers get answers and complete common tasks.",
        tags: ["AI", "Automation", "Conversational"],
        image: images.aichatbotdevelopment,
      },
    ],

    technologies: [
      {
        title: "AI / ML",
        technologies: [
          "OpenAI",
          "Anthropic",
          "Google Gemini",
          "PyTorch",
          "TensorFlow",
        ],
      },
      {
        title: "Application",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Python",
        ],
      },
      {
        title: "Data",
        technologies: [
          "PostgreSQL",
          "MongoDB",
          "MySQL",
          "SQL Server",
          "Vector Databases",
        ],
      },
      {
        title: "Infrastructure",
        technologies: [
          "AWS",
          "Azure",
          "Vercel",
          "Docker",
          "Cloud Infrastructure",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Agriculture",
      "Healthcare",
      "Finance",
      "Retail & E-commerce",
      "Professional Services",
      "SMEs",
    ],

    faqs: [
      {
        question: "Can Mentoroid integrate AI into our existing software?",
        answer:
          "Yes. We can integrate AI capabilities into existing applications, internal tools, APIs, databases and business workflows.",
      },
      {
        question: "Can you work with our internal business data?",
        answer:
          "Yes. We can design systems around approved internal documents, databases and other business information while considering access control, security and data handling requirements.",
      },
      {
        question: "Can Mentoroid build a custom AI solution from scratch?",
        answer:
          "Yes. We can work from an early business idea, an existing workflow or a defined product requirement and develop the appropriate AI and software architecture.",
      },
      {
        question: "How long does an AI development project take?",
        answer:
          "The timeline depends on the scope, integrations, data requirements and production complexity. We define the project scope and delivery milestones before development begins.",
      },
      {
        question: "Can you maintain the AI system after launch?",
        answer:
          "Yes. Ongoing monitoring, optimization, feature development and technical support can be part of the engagement.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "Discovery & Strategy",
        description:
          "You have a problem or opportunity and need help determining where AI fits.",
      },
      {
        number: "02",
        title: "Build a New System",
        description:
          "You have a defined requirement and need a team to design and build the solution.",
      },
      {
        number: "03",
        title: "Improve Existing Software",
        description:
          "You already have a product and want to add intelligent capabilities to it.",
      },
      {
        number: "04",
        title: "Long-Term AI Engineering",
        description:
          "You need an engineering partner to continuously build and improve your AI capabilities.",
      },
    ],

    cta: {
      eyebrow: "BUILD SOMETHING INTELLIGENT",
      title: "Have an AI problem worth solving?",
      description:
        "Tell us what you're trying to build, improve or automate. We'll help you identify the right approach.",
      buttonText: "Start a conversation",
        href: "/contact/?topic=AIDEVELOPMENT"
    },
  },

  /* ==========================================================
     02 — AI CHATBOT DEVELOPMENT
  ========================================================== */

  "ai-chatbot-development": {
    slug: "ai-chatbot-development",
    number: "02",
    name: "AI Chatbot Development",
    shortName: "AI Chatbots",
    eyebrow: "AI CHATBOT DEVELOPMENT",

    hero: {
      title: "AI conversations built around your customers and your business.",
      description:
        "We build intelligent chat experiences that can answer questions, understand context, access trusted information and automate meaningful customer interactions.",
      primaryCta: "Build an AI chatbot",
      secondaryCta: "Explore capabilities",
      image: images.aichatbotdevelopment,
    },

    capabilities: [
      {
        title: "Custom AI Chatbots",
        description:
          "Build conversational experiences around your business, customers, products and workflows.",
      },
      {
        title: "Knowledge-Based Chatbots",
        description:
          "Connect conversational AI to trusted documents, knowledge bases and internal information.",
      },
      {
        title: "WhatsApp AI Assistants",
        description:
          "Create AI-powered customer and business assistants directly inside WhatsApp conversations.",
      },
      {
        title: "Website AI Assistants",
        description:
          "Add intelligent conversational experiences directly to your website or digital product.",
      },
      {
        title: "Customer Support Automation",
        description:
          "Automate repetitive customer questions while allowing complex conversations to reach human teams.",
      },
      {
        title: "API & Workflow Integration",
        description:
          "Connect the chatbot to CRMs, databases, APIs and business workflows.",
      },
    ],

    applications: [
      {
        title: "24/7 Customer Support",
        description:
          "Answer common customer questions at any time without relying entirely on human support teams.",
        outcome: "Faster customer responses",
      },
      {
        title: "Lead Qualification",
        description:
          "Understand visitor intent, collect useful information and qualify potential customers.",
        outcome: "Higher-quality sales conversations",
      },
      {
        title: "Product Assistance",
        description:
          "Help customers understand products, services, features and next steps.",
        outcome: "Better product discovery",
      },
      {
        title: "Internal Knowledge Assistant",
        description:
          "Help employees find answers across company information and documentation.",
        outcome: "Faster internal support",
      },
      {
        title: "WhatsApp Business Assistant",
        description:
          "Automate customer interactions through WhatsApp while maintaining a conversational experience.",
        outcome: "More accessible customer communication",
      },
    ],

    process: [
      {
        number: "01",
        title: "Map the Conversation",
        description:
          "We understand users, intents, questions, workflows and escalation requirements.",
      },
      {
        number: "02",
        title: "Prepare the Knowledge",
        description:
          "We structure the information the assistant needs to provide useful and grounded responses.",
      },
      {
        number: "03",
        title: "Design the Experience",
        description:
          "We design conversation flows, interface behavior and human handoff points.",
      },
      {
        number: "04",
        title: "Build & Integrate",
        description:
          "We connect the assistant with your data, APIs, CRM and operational systems.",
      },
      {
        number: "05",
        title: "Test",
        description:
          "We test conversations, edge cases, reliability and response quality.",
      },
      {
        number: "06",
        title: "Improve",
        description:
          "We monitor real interactions and continuously improve the experience.",
      },
    ],

    controls: [
      {
        title: "Grounded Responses",
        description:
          "The assistant should rely on trusted information wherever the use case requires it.",
      },
      {
        title: "Human Handoff",
        description:
          "Conversations can be transferred to human teams when automation is not appropriate.",
      },
      {
        title: "Privacy",
        description:
          "Customer and business information should be handled according to the system's privacy requirements.",
      },
      {
        title: "Context",
        description:
          "The experience should understand relevant conversation context rather than treating every message independently.",
      },
      {
        title: "Reliability",
        description:
          "The chatbot should behave predictably across common and edge-case interactions.",
      },
    ],

    work: [
      // {
      //   title: "AI Customer Support Assistant",
      //   category: "CONVERSATIONAL AI",
      //   description:
      //     "An intelligent support experience designed to answer customer questions and reduce repetitive support work.",
      //   tags: ["Chatbot", "RAG", "Automation"],
      //   image: images.chatbot,
      // },
      {
        title: "WhatsApp AI Assistant",
        category: "WHATSAPP AI",
        description:
          "A conversational business assistant designed around customer communication and workflow automation.",
        tags: ["WhatsApp", "AI", "Automation"],
        image: images.aichatbotdevelopment,
      },
    ],

    technologies: [
      {
        title: "AI",
        technologies: [
          "OpenAI",
          "Anthropic",
          "Google Gemini",
          "Embeddings",
          "RAG",
        ],
      },
      {
        title: "Application",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Python",
        ],
      },
      {
        title: "Integration",
        technologies: [
          "WhatsApp",
          "REST APIs",
          "CRM",
          "Webhooks",
          "Databases",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Healthcare",
      "Finance",
      "Retail & E-commerce",
      "Professional Services",
      "SMEs",
    ],

    faqs: [
      {
        question: "Can the chatbot use our own business information?",
        answer:
          "Yes. We can design knowledge-based systems that use approved business documents, knowledge bases and other relevant information.",
      },
      {
        question: "Can you build a WhatsApp AI chatbot?",
        answer:
          "Yes. WhatsApp can be integrated into conversational AI and automation workflows depending on the required business setup.",
      },
      {
        question: "Can the chatbot connect to our CRM?",
        answer:
          "Yes. We can integrate the chatbot with suitable APIs, CRM systems, databases and internal tools.",
      },
      {
        question: "Can customers talk to a human when needed?",
        answer:
          "Yes. Human handoff can be designed into the conversation when the request is complex, sensitive or outside the chatbot's scope.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "Chatbot Strategy",
        description:
          "Define the right conversational use case and automation opportunity.",
      },
      {
        number: "02",
        title: "Custom Chatbot Build",
        description:
          "Design and build the complete conversational experience.",
      },
      {
        number: "03",
        title: "Existing Chatbot Upgrade",
        description:
          "Improve an existing chatbot with better intelligence, knowledge or integrations.",
      },
      {
        number: "04",
        title: "Ongoing Optimization",
        description:
          "Continuously improve conversations based on real user interactions.",
      },
    ],

    cta: {
      eyebrow: "MAKE EVERY CONVERSATION MORE USEFUL",
      title: "Ready to build an AI assistant?",
      description:
        "Let's turn repetitive conversations into a better customer and team experience.",
      buttonText: "Start a conversation",
       href:"/contact/?topic=AICHATBOT",
    },
  },

  /* ==========================================================
     03 — AI AUTOMATION
  ========================================================== */

  "ai-automation": {
    slug: "ai-automation",
    number: "03",
    name: "AI Automation",
    shortName: "AI Automation",
    eyebrow: "AI AUTOMATION",

    hero: {
      title: "Turn repetitive business processes into intelligent workflows.",
      description:
        "Mentoroid combines AI, automation and software integration to reduce repetitive work, connect disconnected systems and create workflows that can operate with less manual intervention.",
      primaryCta: "Automate a workflow",
      secondaryCta: "Explore capabilities",
      image: images.aiautomation,
    },

    capabilities: [
      {
        title: "Workflow Automation",
        description:
          "Automate repetitive processes across teams, systems and operational workflows.",
      },
      {
        title: "AI-Powered Decisions",
        description:
          "Use AI to classify information, understand requests and support workflow decisions.",
      },
      {
        title: "Business Process Automation",
        description:
          "Connect multiple steps and systems into coordinated business processes.",
      },
      {
        title: "Lead Automation",
        description:
          "Capture, qualify, route and follow up with leads automatically.",
      },
      {
        title: "Document Automation",
        description:
          "Automate document intake, extraction, classification and processing.",
      },
      {
        title: "System Integration",
        description:
          "Connect the tools your teams already use into a more efficient workflow.",
      },
    ],

    applications: [
      {
        title: "Sales Automation",
        description:
          "Automate lead capture, qualification, routing and follow-up.",
        outcome: "Less manual sales administration",
      },
      {
        title: "Business Process Automation",
        description:
          "Turn repetitive multi-step operations into structured automated workflows.",
        outcome: "More efficient operations",
      },
      {
        title: "Lead Qualification",
        description:
          "Use AI to understand lead intent and prioritize opportunities.",
        outcome: "Better use of sales capacity",
      },
      {
        title: "Document Processing",
        description:
          "Extract and route information from business documents automatically.",
        outcome: "Reduced manual data entry",
      },
      {
        title: "Customer Operations",
        description:
          "Automate repetitive customer workflows while keeping human intervention available.",
        outcome: "Faster service delivery",
      },
    ],

    process: [
      {
        number: "01",
        title: "Map",
        description:
          "We document how the process works today and identify repetitive or inefficient steps.",
      },
      {
        number: "02",
        title: "Prioritize",
        description:
          "We identify the highest-value opportunities for automation.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "We define the workflow, decision points, integrations and human intervention.",
      },
      {
        number: "04",
        title: "Automate",
        description:
          "We build the workflow and connect the systems involved.",
      },
      {
        number: "05",
        title: "Validate",
        description:
          "We test the workflow against real scenarios and edge cases.",
      },
      {
        number: "06",
        title: "Optimize",
        description:
          "We monitor results and improve the workflow over time.",
      },
    ],

    controls: [
      {
        title: "Reliability",
        description:
          "Automated processes need predictable behavior and clear failure handling.",
      },
      {
        title: "Human Control",
        description:
          "Important decisions can include review and approval rather than complete automation.",
      },
      {
        title: "Traceability",
        description:
          "Teams should be able to understand what happened within an automated workflow.",
      },
      {
        title: "Integration",
        description:
          "Automation should work with existing business systems rather than creating another isolated tool.",
      },
      {
        title: "Scalability",
        description:
          "Workflows should be designed to handle growing volumes and changing business requirements.",
      },
    ],

    work: [
      {
        title: "Automated Lead Qualification",
        category: "SALES AUTOMATION",
        description:
          "An AI-powered workflow that evaluates incoming leads and routes opportunities to the right team.",
        tags: ["AI", "Sales", "Automation"],
        image: images.aiautomation,
      },
      {
        title: "Business Workflow Automation",
        category: "PROCESS AUTOMATION",
        description:
          "A connected workflow designed to reduce repetitive operational tasks across multiple systems.",
        tags: ["Workflow", "Integration", "AI"],
        image: images.aiTeam,
      },
    ],

    technologies: [
      {
        title: "AI",
        technologies: [
          "OpenAI",
          "Anthropic",
          "Gemini",
          "LLMs",
          "Machine Learning",
        ],
      },
      {
        title: "Application",
        technologies: [
          "Next.js",
          "React",
          "Node.js",
          "Python",
          "TypeScript",
        ],
      },
      {
        title: "Automation",
        technologies: [
          "REST APIs",
          "Webhooks",
          "CRMs",
          "Databases",
          "Third-party APIs",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Healthcare",
      "Finance",
      "Retail & E-commerce",
      "Professional Services",
      "SMEs",
    ],

    faqs: [
      {
        question: "What kind of processes can Mentoroid automate?",
        answer:
          "We focus on repetitive, structured or knowledge-heavy workflows where automation can reduce manual work or improve speed and consistency.",
      },
      {
        question: "Can you connect multiple software systems?",
        answer:
          "Yes. Where suitable APIs or integration mechanisms are available, we can connect different systems into a coordinated workflow.",
      },
      {
        question: "Does automation mean removing humans completely?",
        answer:
          "Not necessarily. Many business workflows benefit from human approval or review at important decision points.",
      },
      {
        question: "Can AI be added to an existing automation?",
        answer:
          "Yes. AI can be introduced where understanding, classification, generation or decision support adds value to an existing workflow.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "Automation Audit",
        description:
          "Identify where automation can create the most meaningful operational improvement.",
      },
      {
        number: "02",
        title: "Workflow Build",
        description:
          "Design and implement a new automated business process.",
      },
      {
        number: "03",
        title: "System Integration",
        description:
          "Connect existing tools and systems into a unified workflow.",
      },
      {
        number: "04",
        title: "Automation Optimization",
        description:
          "Improve and expand workflows that are already running.",
      },
    ],

    cta: {
      eyebrow: "AUTOMATE THE WORK THAT SLOWS YOU DOWN",
      title: "Which process should work without you?",
      description:
        "Tell us where your team is spending too much time on repetitive work.",
      buttonText: "Discuss automation",
         href:"/contact/?topic=AIAUTOMATION",
    },
  },

  /* ==========================================================
     04 — AI SAAS DEVELOPMENT
  ========================================================== */

  "ai-saas-development": {
    slug: "ai-saas-development",
    number: "04",
    name: "AI SaaS Development",
    shortName: "AI SaaS",
    eyebrow: "AI SAAS DEVELOPMENT",

    hero: {
      title: "Turn an AI idea into a product people can actually use.",
      description:
        "We design and develop AI-powered SaaS products from concept to production, combining product experience, application engineering and intelligent systems.",
      primaryCta: "Build an AI product",
      secondaryCta: "Explore capabilities",
      image: images.aisaasdevelopment,
    },

    capabilities: [
      {
        title: "AI Product Strategy",
        description:
          "Translate an AI opportunity into a clear product concept and technical direction.",
      },
      {
        title: "SaaS Architecture",
        description:
          "Design scalable application architecture around users, data, AI workloads and business requirements.",
      },
      {
        title: "AI Feature Development",
        description:
          "Build intelligent product features that create meaningful value for users.",
      },
      {
        title: "Multi-Tenant Platforms",
        description:
          "Design SaaS products around multiple customers, organizations and permission levels.",
      },
      {
        title: "Subscription & Billing",
        description:
          "Integrate product plans, subscriptions and billing workflows into the SaaS experience.",
      },
      {
        title: "Production Engineering",
        description:
          "Build the infrastructure, monitoring and application foundations required for production.",
      },
    ],

    applications: [
      {
        title: "AI Productivity Platforms",
        description:
          "Build products that help users complete knowledge-heavy work faster.",
        outcome: "Higher user productivity",
      },
      {
        title: "Vertical AI Products",
        description:
          "Create AI products designed around the workflows of a specific industry.",
        outcome: "Industry-specific intelligence",
      },
      {
        title: "AI Analytics Platforms",
        description:
          "Turn business data into useful insights and intelligent recommendations.",
        outcome: "Better data-driven decisions",
      },
      {
        title: "AI Workflow Products",
        description:
          "Package automation and intelligence into a product customers can use themselves.",
        outcome: "Productized automation",
      },
    ],

    process: [
      {
        number: "01",
        title: "Product Discovery",
        description:
          "Understand the users, problem, market opportunity and AI role.",
      },
      {
        number: "02",
        title: "Product Definition",
        description:
          "Define the MVP, user journeys, architecture and technical requirements.",
      },
      {
        number: "03",
        title: "Experience Design",
        description:
          "Design the product interface and intelligent interactions.",
      },
      {
        number: "04",
        title: "Build",
        description:
          "Develop the application, AI layer, data architecture and integrations.",
      },
      {
        number: "05",
        title: "Launch",
        description:
          "Deploy the product and establish production monitoring.",
      },
      {
        number: "06",
        title: "Scale",
        description:
          "Improve the product based on user feedback, data and business growth.",
      },
    ],

    controls: [
      {
        title: "Product Experience",
        description:
          "AI should feel like part of the product rather than an isolated technical feature.",
      },
      {
        title: "Scalability",
        description:
          "Architecture should support growing customers, workloads and data.",
      },
      {
        title: "Cost Efficiency",
        description:
          "AI infrastructure and model usage should be considered as part of product economics.",
      },
      {
        title: "Security",
        description:
          "Customer data, access controls and application security should be designed into the platform.",
      },
      {
        title: "Observability",
        description:
          "Production systems need visibility into application and AI behavior.",
      },
    ],

    work: [
      {
        title: "AI SaaS Platform",
        category: "AI PRODUCT",
        description:
          "A scalable AI-powered platform designed around a focused business workflow.",
        tags: ["SaaS", "AI", "Next.js"],
        image: images.aisaasdevelopment,
      },
    ],

    technologies: [
      {
        title: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
        ],
      },
      {
        title: "Backend",
        technologies: [
          "Node.js",
          "Python",
          "REST APIs",
          "Serverless",
        ],
      },
      {
        title: "AI",
        technologies: [
          "OpenAI",
          "Anthropic",
          "Gemini",
          "RAG",
          "AI Agents",
        ],
      },
      {
        title: "Data & Infrastructure",
        technologies: [
          "PostgreSQL",
          "MongoDB",
          "AWS",
          "Azure",
          "Vercel",
          "Docker",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Healthcare",
      "Finance",
      "Agriculture",
      "Professional Services",
      "Retail & E-commerce",
    ],

    faqs: [
      {
        question: "Can Mentoroid build an AI SaaS product from an idea?",
        answer:
          "Yes. We can help define the product, architecture and MVP and then develop the platform around the validated requirements.",
      },
      {
        question: "Can you build the complete SaaS product?",
        answer:
          "Yes. The engagement can cover frontend, backend, AI capabilities, database, integrations and production infrastructure.",
      },
      {
        question: "Can you improve an existing SaaS product?",
        answer:
          "Yes. We can add AI capabilities, improve architecture, develop new features or optimize existing workflows.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "Idea to MVP",
        description:
          "Turn an early concept into a usable AI-powered product.",
      },
      {
        number: "02",
        title: "Product Development",
        description:
          "Build the next stage of an already defined SaaS product.",
      },
      {
        number: "03",
        title: "AI Integration",
        description:
          "Add intelligent capabilities to an existing SaaS application.",
      },
      {
        number: "04",
        title: "Long-Term Product Engineering",
        description:
          "Work with Mentoroid as an extended product engineering team.",
      },
    ],

    cta: {
      eyebrow: "BUILD THE PRODUCT",
      title: "Have an AI product in mind?",
      description:
        "Let's turn the idea into a product architecture and a clear path to launch.",
      buttonText: "Start a conversation",
         href:"/contact/?topic=AISAAS",
    },
  },

  /* ==========================================================
     05 — MACHINE LEARNING DEVELOPMENT
  ========================================================== */

  "machine-learning-development": {
    slug: "machine-learning-development",
    number: "05",
    name: "Machine Learning Development",
    shortName: "Machine Learning",
    eyebrow: "MACHINE LEARNING DEVELOPMENT",

    hero: {
      title: "Turn your data into systems that learn, predict and improve.",
      description:
        "Mentoroid develops machine learning systems for prediction, classification, recommendation, forecasting and intelligent decision support.",
      primaryCta: "Build an ML solution",
      secondaryCta: "Explore capabilities",
      image: images.machinelearningdevelopment,
    },

    capabilities: [
      {
        title: "Predictive Modeling",
        description:
          "Build models that identify patterns and predict future outcomes from historical data.",
      },
      {
        title: "Classification",
        description:
          "Automatically categorize data, users, documents or events according to defined requirements.",
      },
      {
        title: "Recommendation Systems",
        description:
          "Create personalized recommendations using behavioral and contextual data.",
      },
      {
        title: "Forecasting",
        description:
          "Use historical patterns and relevant signals to estimate future demand or behavior.",
      },
      {
        title: "Computer Vision",
        description:
          "Build systems that understand and analyze visual information.",
      },
      {
        title: "Model Deployment",
        description:
          "Move trained models into reliable production environments and applications.",
      },
    ],

    applications: [
      {
        title: "Demand Forecasting",
        description:
          "Predict future demand to support planning and inventory decisions.",
        outcome: "Better planning",
      },
      {
        title: "Customer Prediction",
        description:
          "Identify behavioral patterns and predict customer actions.",
        outcome: "More informed customer strategies",
      },
      {
        title: "Recommendation Systems",
        description:
          "Personalize products, content or experiences based on relevant signals.",
        outcome: "More relevant user experiences",
      },
      {
        title: "Risk Detection",
        description:
          "Identify patterns associated with risk, anomalies or unusual activity.",
        outcome: "Earlier risk identification",
      },
      {
        title: "Image Intelligence",
        description:
          "Analyze images and visual information using computer vision models.",
        outcome: "Automated visual analysis",
      },
    ],

    process: [
      {
        number: "01",
        title: "Data Assessment",
        description:
          "Understand available data, quality, structure and the business problem.",
      },
      {
        number: "02",
        title: "Model Strategy",
        description:
          "Select the appropriate modeling approach and define evaluation criteria.",
      },
      {
        number: "03",
        title: "Develop",
        description:
          "Prepare data, train models and iterate against measurable objectives.",
      },
      {
        number: "04",
        title: "Validate",
        description:
          "Evaluate model performance using appropriate validation methods.",
      },
      {
        number: "05",
        title: "Deploy",
        description:
          "Integrate the model into a production application or workflow.",
      },
      {
        number: "06",
        title: "Monitor",
        description:
          "Track model behavior and performance as real-world data changes.",
      },
    ],

    controls: [
      {
        title: "Data Quality",
        description:
          "Model quality depends heavily on the quality, relevance and consistency of the underlying data.",
      },
      {
        title: "Model Performance",
        description:
          "Models should be evaluated using metrics that reflect the actual business requirement.",
      },
      {
        title: "Explainability",
        description:
          "Where necessary, model behavior should be understandable to the people relying on its output.",
      },
      {
        title: "Drift",
        description:
          "Production models need monitoring as real-world data and behavior change.",
      },
      {
        title: "Deployment",
        description:
          "A useful model needs a reliable path into the application or workflow where it creates value.",
      },
    ],

    work: [
      {
        title: "Predictive Intelligence Platform",
        category: "MACHINE LEARNING",
        description:
          "A predictive system designed to turn historical business data into actionable intelligence.",
        tags: ["ML", "Prediction", "Analytics"],
        image: images.aidevelopment,
      },
    ],

    technologies: [
      {
        title: "ML",
        technologies: [
          "Python",
          "PyTorch",
          "TensorFlow",
          "Scikit-learn",
          "Pandas",
        ],
      },
      {
        title: "Data",
        technologies: [
          "PostgreSQL",
          "MongoDB",
          "SQL Server",
          "Data Pipelines",
        ],
      },
      {
        title: "Deployment",
        technologies: [
          "Docker",
          "AWS",
          "Azure",
          "APIs",
          "Cloud Infrastructure",
        ],
      },
    ],

    industries: [
      "Agriculture",
      "Healthcare",
      "Finance",
      "Retail & E-commerce",
      "Education",
      "Startups & SaaS",
      "Professional Services",
    ],

    faqs: [
      {
        question: "What kind of machine learning models can Mentoroid build?",
        answer:
          "Depending on the problem, we can develop predictive, classification, recommendation, forecasting and computer vision solutions.",
      },
      {
        question: "Do we need a large dataset?",
        answer:
          "Not every problem requires the same amount of data. The feasibility depends on the use case, available data and desired outcome.",
      },
      {
        question: "Can you deploy an ML model into our existing application?",
        answer:
          "Yes. Models can be exposed through appropriate services or integrated into existing application workflows.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "ML Feasibility",
        description:
          "Assess your data and determine whether machine learning is appropriate for the problem.",
      },
      {
        number: "02",
        title: "Model Development",
        description:
          "Build and validate a model around defined business requirements.",
      },
      {
        number: "03",
        title: "Production Deployment",
        description:
          "Integrate the model into a production system.",
      },
      {
        number: "04",
        title: "Model Optimization",
        description:
          "Improve performance and monitor models over time.",
      },
    ],

    cta: {
      eyebrow: "MAKE DATA MORE USEFUL",
      title: "Have a prediction problem?",
      description:
        "Tell us what you're trying to understand, predict or optimize.",
      buttonText: "Discuss your project",
         href:"/contact/?topic=MLDEVELOPMENT",
    },
  },

  /* ==========================================================
     06 — WEB & SOFTWARE DEVELOPMENT
  ========================================================== */

  "web-application-development": {
    slug: "web-application-development",
    number: "06",
    name: "Web & Software Development",
    shortName: "Web Development",
    eyebrow: "WEB & SOFTWARE DEVELOPMENT",

    hero: {
      title: "Digital products built to be fast, useful and ready to grow.",
      description:
        "Mentoroid designs and develops modern websites, web applications and software platforms with strong user experiences, scalable architecture and production-ready engineering.",
      primaryCta: "Build your product",
      secondaryCta: "Explore capabilities",
      image: images.webdevelopment,
    },

    capabilities: [
      {
        title: "Web Applications",
        description:
          "Build responsive, production-ready web applications around real business requirements.",
      },
      {
        title: "Custom Software",
        description:
          "Develop software tailored to workflows that off-the-shelf tools cannot solve effectively.",
      },
      {
        title: "Frontend Engineering",
        description:
          "Create fast, responsive interfaces with strong interaction and visual quality.",
      },
      {
        title: "Backend Engineering",
        description:
          "Build APIs, databases and backend systems that support reliable applications.",
      },
      {
        title: "AI-Ready Applications",
        description:
          "Design software foundations that can integrate AI capabilities where they create value.",
      },
      {
        title: "Product Modernization",
        description:
          "Improve existing applications through better architecture, performance and experience.",
      },
    ],

    applications: [
      {
        title: "Business Platforms",
        description:
          "Build custom software around your organization's specific workflows.",
        outcome: "Better operational fit",
      },
      {
        title: "Customer Portals",
        description:
          "Create secure digital experiences for customers, partners or members.",
        outcome: "Better customer experience",
      },
      {
        title: "SaaS Applications",
        description:
          "Build scalable web products for subscription-based businesses.",
        outcome: "Product-ready architecture",
      },
      {
        title: "Internal Tools",
        description:
          "Replace repetitive spreadsheets and disconnected workflows with custom software.",
        outcome: "Improved team efficiency",
      },
      {
        title: "Corporate Websites",
        description:
          "Create premium digital experiences that communicate the value of a business clearly.",
        outcome: "Stronger digital presence",
      },
    ],

    process: [
      {
        number: "01",
        title: "Discover",
        description:
          "Understand users, business requirements, workflows and technical constraints.",
      },
      {
        number: "02",
        title: "Architect",
        description:
          "Define the application architecture, data model and technical foundation.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "Create the interface and experience around real user journeys.",
      },
      {
        number: "04",
        title: "Develop",
        description:
          "Build the application through iterative development and testing.",
      },
      {
        number: "05",
        title: "Launch",
        description:
          "Deploy the product and establish production infrastructure.",
      },
      {
        number: "06",
        title: "Improve",
        description:
          "Continue improving the product based on users, performance and business priorities.",
      },
    ],

    controls: [
      {
        title: "Performance",
        description:
          "Fast experiences and efficient architecture are considered from the beginning.",
      },
      {
        title: "Responsive Design",
        description:
          "The experience should work naturally across desktop, tablet and mobile.",
      },
      {
        title: "Security",
        description:
          "Authentication, authorization, data protection and secure development practices matter throughout the product.",
      },
      {
        title: "Scalability",
        description:
          "Architecture should be able to evolve as users, features and data increase.",
      },
      {
        title: "Maintainability",
        description:
          "Code and architecture should remain understandable as the product grows.",
      },
    ],

    work: [
      {
    title: "Learning Management System",
    category: "EDTECH PLATFORM",
    description:
      "A digital learning platform that brings courses, learner management, educational resources and progress tracking into one seamless experience.",
    tags: ["Next.js", "LMS", "Full Stack"],
    image: {
      src: "/assets/services/hero/aiteam.webp",
      alt: "Digital learning platform and educational technology workspace",
    },
  },
  {
    title: "Customer Relationship Portal",
    category: "WEB APPLICATION",
    description:
      "A secure customer portal designed to centralize account information, manage interactions, track requests and improve customer engagement.",
    tags: ["React", "API Integration", "Dashboard"],
    image: {
      src: "/assets/services/hero/web-development.webp",
      alt: "Customer relationship management dashboard interface",
    },
  },
    ],

    technologies: [
      {
        title: "Frontend",
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "JavaScript",
        ],
      },
      {
        title: "Backend",
        technologies: [
          "Node.js",
          "Express.js",
          "Python",
          "REST APIs",
        ],
      },
      {
        title: "Database",
        technologies: [
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "SQL Server",
        ],
      },
      {
        title: "Infrastructure",
        technologies: [
          "Vercel",
          "AWS",
          "Azure",
          "Docker",
          "Cloudinary",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Healthcare",
      "Finance",
      "Agriculture",
      "Retail & E-commerce",
      "Professional Services",
      "SMEs",
    ],

    faqs: [
      {
        question: "Can Mentoroid build a website and web application together?",
        answer:
          "Yes. We can create a public-facing website and the application or platform behind it as part of one connected product.",
      },
      {
        question: "Can you work on an existing application?",
        answer:
          "Yes. We can improve an existing codebase, add features, modernize architecture or address performance and usability issues.",
      },
      {
        question: "Do you build responsive applications?",
        answer:
          "Yes. Responsive behavior across desktop, tablet and mobile is considered throughout the design and development process.",
      },
      {
        question: "Can AI be added to a web application?",
        answer:
          "Yes. AI capabilities can be integrated into suitable web applications, workflows and user experiences.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "New Product Development",
        description:
          "Design and build a new website, application or software platform.",
      },
      {
        number: "02",
        title: "Application Development",
        description:
          "Build the next version of an existing product or internal system.",
      },
      {
        number: "03",
        title: "Product Modernization",
        description:
          "Improve an existing application's architecture, performance and experience.",
      },
      {
        number: "04",
        title: "Dedicated Engineering",
        description:
          "Extend your existing team with ongoing engineering support.",
      },
    ],

    cta: {
      eyebrow: "BUILD THE DIGITAL PRODUCT",
      title: "What are you building next?",
      description:
        "From a new website to a complete software platform, let's build something useful.",
      buttonText: "Start a conversation",
      href:"/contact/?topic=WEBAPPDEVELOPMENT"
    },
  },

  /* ==========================================================
     07 — AI CONSULTING
  ========================================================== */

  "ai-consulting": {
    slug: "ai-consulting",
    number: "07",
    name: "AI Consulting",
    shortName: "AI Consulting",
    eyebrow: "AI CONSULTING",

    hero: {
      title: "Find where AI can create real value for your business.",
      description:
        "Not every business problem needs AI. Mentoroid helps organizations identify the right opportunities, define practical solutions and create a clear path from idea to implementation.",
      primaryCta: "Talk to an AI expert",
      secondaryCta: "Explore capabilities",
      image: images.aiconsulting,
    },

    capabilities: [
      {
        title: "AI Opportunity Assessment",
        description:
          "Identify processes, products and customer experiences where AI could create meaningful value.",
      },
      {
        title: "AI Strategy",
        description:
          "Develop a practical AI roadmap aligned with business priorities.",
      },
      {
        title: "Use Case Discovery",
        description:
          "Evaluate potential AI use cases based on impact, feasibility and organizational readiness.",
      },
      {
        title: "Technical Architecture",
        description:
          "Define the technology, data and system architecture required for an AI initiative.",
      },
      {
        title: "AI Product Strategy",
        description:
          "Explore how AI can become part of a new or existing product.",
      },
      {
        title: "Implementation Planning",
        description:
          "Turn strategic recommendations into a practical implementation roadmap.",
      },
    ],

    applications: [
      {
        title: "AI Readiness",
        description:
          "Understand where your organization is today and what needs to change to adopt AI effectively.",
        outcome: "Clearer AI direction",
      },
      {
        title: "Process Assessment",
        description:
          "Identify repetitive or knowledge-heavy processes where AI and automation could help.",
        outcome: "Prioritized automation opportunities",
      },
      {
        title: "AI Product Discovery",
        description:
          "Explore and validate AI-powered product opportunities.",
        outcome: "Better product decisions",
      },
      {
        title: "Technology Selection",
        description:
          "Evaluate appropriate models, platforms, architecture and implementation approaches.",
        outcome: "More informed technology choices",
      },
    ],

    process: [
      {
        number: "01",
        title: "Understand",
        description:
          "Understand the business, objectives, workflows, customers and constraints.",
      },
      {
        number: "02",
        title: "Discover",
        description:
          "Identify and evaluate potential AI opportunities.",
      },
      {
        number: "03",
        title: "Prioritize",
        description:
          "Rank opportunities by business impact, feasibility and complexity.",
      },
      {
        number: "04",
        title: "Design",
        description:
          "Define the target solution, architecture and implementation approach.",
      },
      {
        number: "05",
        title: "Plan",
        description:
          "Create a practical roadmap from initial validation to production.",
      },
      {
        number: "06",
        title: "Build",
        description:
          "Where required, continue from strategy into actual product and system development.",
      },
    ],

    controls: [
      {
        title: "Business Value",
        description:
          "AI should be connected to a meaningful business outcome rather than added simply because the technology exists.",
      },
      {
        title: "Feasibility",
        description:
          "Potential solutions should be evaluated against data, technology, budget and operational constraints.",
      },
      {
        title: "Risk",
        description:
          "AI initiatives should consider privacy, security, reliability and operational risks.",
      },
      {
        title: "Adoption",
        description:
          "A technically strong solution still needs to fit the people and processes that will use it.",
      },
      {
        title: "Long-Term Fit",
        description:
          "Technology choices should consider how the system will evolve beyond the first implementation.",
      },
    ],

    work: [
      {
        title: "AI Transformation Roadmap",
        category: "AI STRATEGY",
        description:
          "A practical roadmap connecting business priorities with AI opportunities and implementation steps.",
        tags: ["Strategy", "AI", "Roadmap"],
        image: images.aiconsulting,
      },
    ],

    technologies: [
      {
        title: "AI",
        technologies: [
          "Generative AI",
          "AI Agents",
          "RAG",
          "Machine Learning",
          "Computer Vision",
        ],
      },
      {
        title: "Application",
        technologies: [
          "Next.js",
          "React",
          "Node.js",
          "Python",
          "APIs",
        ],
      },
      {
        title: "Data",
        technologies: [
          "PostgreSQL",
          "MongoDB",
          "SQL Server",
          "Vector Databases",
        ],
      },
    ],

    industries: [
      "Startups & SaaS",
      "Education",
      "Agriculture",
      "Healthcare",
      "Finance",
      "Retail & E-commerce",
      "Professional Services",
      "SMEs",
    ],

    faqs: [
      {
        question: "Does Mentoroid provide AI strategy before development?",
        answer:
          "Yes. We can start with discovery and strategy when the right AI solution or implementation path is not yet clear.",
      },
      {
        question: "Do we need to know exactly what AI technology we want?",
        answer:
          "No. You can start with the business problem. We can help determine whether AI is appropriate and what type of solution makes sense.",
      },
      {
        question: "Can consulting continue into development?",
        answer:
          "Yes. Strategy and implementation can be handled as connected phases when development is required.",
      },
    ],

    engagement: [
      {
        number: "01",
        title: "AI Discovery",
        description:
          "Explore where AI could create meaningful value within your business.",
      },
      {
        number: "02",
        title: "AI Strategy",
        description:
          "Create a prioritized roadmap for AI adoption.",
      },
      {
        number: "03",
        title: "Technical Advisory",
        description:
          "Get support with architecture, technology and implementation decisions.",
      },
      {
        number: "04",
        title: "Strategy to Build",
        description:
          "Continue from strategy into actual product and system development.",
      },
    ],

    cta: {
      eyebrow: "START WITH THE PROBLEM",
      title: "Not sure where AI fits?",
      description:
        "You don't need to arrive with the technology figured out. Start with the problem.",
      buttonText: "Talk to Mentoroid",
         href:"/contact/?topic=AICONSULTING",
    },
  },
};

/* ============================================================
   HELPERS
============================================================ */

export const serviceList = Object.values(services);

export const getServiceBySlug = (
  slug: string
): ServiceData | undefined => {
  return services[slug];
};

export const getServiceSlugs = (): string[] => {
  return Object.keys(services);
};

export default services;