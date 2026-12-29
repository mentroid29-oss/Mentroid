// data/expertise/expertise.ts

export type ExpertiseCategory = "AI Engineering" | "Advanced Systems";

export type ExpertiseStackGroup = {
  title: string;
  items: string[];
};

export type ExpertiseCapability = {
  number: string;
  title: string;
  description: string;
};

export type ExpertiseBuildItem = {
  number: string;
  title: string;
  description: string;
  image: string;
};

export type ExpertiseApproachStep = {
  number: string;
  title: string;
  description: string;
};

export type ExpertiseArchitectureNode = {
  id: string;
  title: string;
  description: string;
};

export type ExpertiseUseCase = {
  number: string;
  title: string;
  description: string;
};

export type ExpertiseDeliverable = {
  number: string;
  title: string;
  description: string;
};

export type ExpertiseEvaluationItem = {
  title: string;
  description: string;
};

export type ExpertiseFAQ = {
  question: string;
  answer: string;
};

export type ExpertisePage = {
  slug: string;
  number: string;
  category: ExpertiseCategory;
  title: string;
  shortTitle: string;
  description: string;
  heroLabel: string;
  heroCTA: string;
  heroHref: string;
  heroImage: string;

  capabilities: ExpertiseCapability[];

  whatWeBuild: {
    title: string;
    description: string;
    items: ExpertiseBuildItem[];
  };

  approach: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ExpertiseApproachStep[];
  };

  technicalStack: {
    eyebrow: string;
    title: string;
    description: string;
    groups: ExpertiseStackGroup[];
  };

  architecture: {
    eyebrow: string;
    title: string;
    description: string;
    nodes: ExpertiseArchitectureNode[];
  };

  useCases: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExpertiseUseCase[];
  };

  deliverables: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExpertiseDeliverable[];
  };

  evaluation: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExpertiseEvaluationItem[];
  };

  relatedServices: {
    title: string;
    description: string;
    items: {
      title: string;
      href: string;
    }[];
  };

  faq: ExpertiseFAQ[];

  finalCTA: {
    eyebrow: string;
    title: string;
    description: string;
    label: string;
    href: string;
  };
};

export type ExpertiseDomain = {
  number: string;
  title: string;
  description: string;
  href: string;
  category: ExpertiseCategory;
};

/* -------------------------------------------------------------------------- */
/* EXPERTISE HUB                                                              */
/* -------------------------------------------------------------------------- */

export const expertiseDomains: ExpertiseDomain[] = [
  {
    number: "01",
    title: "Generative AI",
    description:
      "Define the task, provide useful context and evaluate model-generated results against the application's requirements.",
    href: "/expertise/generative-ai",
    category: "AI Engineering",
  },

  {
    number: "02",
    title: "AI Agents",
    description:
      "Connect AI models with tools, business systems and controlled actions to support useful multi-step workflows.",
    href: "/expertise/ai-agents",
    category: "AI Engineering",
  },

  {
    number: "03",
    title: "RAG Systems",
    description:
      "Connect AI answers to selected information through retrieval, source controls, permissions and evaluation.",
    href: "/expertise/rag",
    category: "AI Engineering",
  },

  {
    number: "04",
    title: "Machine Learning",
    description:
      "Build predictive systems around representative data, measurable outcomes and the decisions the result supports.",
    href: "/expertise/machine-learning",
    category: "AI Engineering",
  },

  {
    number: "05",
    title: "Deep Learning",
    description:
      "Develop learning systems for complex patterns, representation and task-specific prediction.",
    href: "/expertise/deep-learning",
    category: "Advanced Systems",
  },

  {
    number: "06",
    title: "Computer Vision",
    description:
      "Design image and video applications around representative visual data, operating conditions and meaningful failure cases.",
    href: "/expertise/computer-vision",
    category: "Advanced Systems",
  },

  {
    number: "07",
    title: "Predictive Analytics",
    description:
      "Turn historical and contextual information into useful predictions that support real business decisions.",
    href: "/expertise/predictive-analytics",
    category: "Advanced Systems",
  },

  {
    number: "08",
    title: "Workflow Automation",
    description:
      "Connect systems, rules and actions into workflows that make repeatable business processes easier to operate.",
    href: "/expertise/workflow-automation",
    category: "Advanced Systems",
  },
];

/* -------------------------------------------------------------------------- */
/* EXPERTISE DETAIL PAGES                                                     */
/* -------------------------------------------------------------------------- */

export const expertisePages: Record<string, ExpertisePage> = {
  /* ======================================================================== */
  /* 01 — GENERATIVE AI                                                       */
  /* ======================================================================== */

  "generative-ai": {
    slug: "generative-ai",
    number: "01",
    category: "AI Engineering",

    shortTitle: "Generative AI",

    heroLabel: "GENERATIVE AI / EXPERTISE",

    title:
      "	Generative AI that turns ideas into intelligent experiences",

    description:
      "Generative AI can help interpret, summarise or draft information within an application. The engineering work is to connect that capability to a useful task, suitable sources and clear review criteria.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=EXP01",
    heroImage: "/assets/expertise/generative-ai/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Content generation",
        description:
          "Generate structured text, drafts and other application outputs around clearly defined requirements.",
      },
      {
        number: "02",
        title: "Summarisation",
        description:
          "Interpret and condense documents, conversations and other information into useful outputs.",
      },
      {
        number: "03",
        title: "Information extraction",
        description:
          "Transform unstructured information into structured fields or application-ready data.",
      },
      {
        number: "04",
        title: "Conversational applications",
        description:
          "Build interfaces where users can interact with information through natural language.",
      },
      {
        number: "05",
        title: "Knowledge assistance",
        description:
          "Connect generation with selected business information where the task requires contextual answers.",
      },
      {
        number: "06",
        title: "AI-powered workflows",
        description:
          "Use model capabilities inside broader application and business processes.",
      },
    ],

    whatWeBuild: {
      title: "Build AI that creates, understands and assists",
      description:
        "We connect model capabilities to the task, information and application controls required by the product.",

      items: [
        {
          number: "01",
          title: "AI Copilots",
          description:
            "Assist users inside an application with drafting, interpretation, summarisation or guided actions.",
          image: "/assets/expertise/generative-ai/ai-copilots.webp",
        },
        {
          number: "02",
          title: "Document Intelligence",
          description:
            "Extract, classify, summarise and transform information from documents.",
          image: "/assets/expertise/generative-ai/document-intelligence.webp",
        },
        {
          number: "03",
          title: "Knowledge Assistants",
          description:
            "Connect AI answers to selected business information and defined access requirements.",
          image: "/assets/expertise/generative-ai/knowledge-assistants.webp",
        },
        {
          number: "04",
          title: "AI Content Systems",
          description:
            "Generate useful content within a defined structure, workflow and review process.",
          image: "/assets/expertise/generative-ai/ai-content-systems.webp",
        },
        {
          number: "05",
          title: "AI-Powered Applications",
          description:
            "Build complete application experiences around generative AI rather than treating the model as an isolated feature.",
          image: "/assets/expertise/generative-ai/ai-powered-applications.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Define the task before choosing the model",
      description:
        "A useful Generative AI system starts with the application requirement, not the model name.",

      steps: [
        {
          number: "01",
          title: "Define",
          description:
            "Describe the input, expected output and what would make the result unsuitable.",
        },
        {
          number: "02",
          title: "Contextualise",
          description:
            "Determine which instructions, examples or business information the model needs.",
        },
        {
          number: "03",
          title: "Control",
          description:
            "Keep authentication, permissions, validation and action limits inside the application design.",
        },
        {
          number: "04",
          title: "Evaluate",
          description:
            "Test representative examples, unclear inputs and failure behaviour against agreed criteria.",
        },
        {
          number: "05",
          title: "Deploy",
          description:
            "Move the defined workflow into a controlled application environment.",
        },
        {
          number: "06",
          title: "Improve",
          description:
            "Track changes to prompts, models and sources against the same evaluation method.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "The technology around the model matters",
      description:
        "Generative AI applications usually combine models, application logic, data, retrieval and integration layers.",

      groups: [
        {
          title: "Models",
          items: [
            "Large Language Models",
            "Multimodal Models",
            "Open-source Models",
            "Model APIs",
          ],
        },
        {
          title: "AI Engineering",
          items: [
            "Prompt Engineering",
            "Context Engineering",
            "Structured Outputs",
            "Tool Calling",
          ],
        },
        {
          title: "Data & Retrieval",
          items: [
            "Embeddings",
            "Vector Search",
            "Knowledge Sources",
            "Document Processing",
          ],
        },
        {
          title: "Application",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "SYSTEM ARCHITECTURE",
      title: "Generation is one part of the application",
      description:
        "The model sits inside a larger system responsible for context, access, validation and application behaviour.",

      nodes: [
        {
          id: "user",
          title: "User",
          description: "Request or task enters the application.",
        },
        {
          id: "application",
          title: "Application",
          description: "Validates the request and manages the user experience.",
        },
        {
          id: "context",
          title: "Context",
          description: "Relevant instructions, examples or trusted information.",
        },
        {
          id: "model",
          title: "AI Model",
          description: "Generates or transforms the requested output.",
        },
        {
          id: "validation",
          title: "Validation",
          description: "Checks the result against application requirements.",
        },
        {
          id: "output",
          title: "Output",
          description: "Useful result returned to the user or workflow.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Where Generative AI can support real work",
      description:
        "The right application depends on the task, information available and consequences of an incorrect result.",

      items: [
        {
          number: "01",
          title: "Customer Support",
          description:
            "Assist support teams with grounded answers, summarisation and response preparation.",
        },
        {
          number: "02",
          title: "Internal Knowledge",
          description:
            "Help teams find and understand relevant organisational information.",
        },
        {
          number: "03",
          title: "Document Workflows",
          description:
            "Extract, summarise and transform information from business documents.",
        },
        {
          number: "04",
          title: "Sales Assistance",
          description:
            "Support research, preparation and content generation inside sales workflows.",
        },
        {
          number: "05",
          title: "Education",
          description:
            "Create guided learning and assistance experiences around defined educational tasks.",
        },
        {
          number: "06",
          title: "Business Operations",
          description:
            "Support repetitive information-heavy workflows with controlled AI capabilities.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "From technical direction to production",
      description:
        "The output of an engagement depends on the scope, but can include the following engineering layers.",

      items: [
        {
          number: "01",
          title: "Technical Architecture",
          description:
            "Define the model, application, data and integration architecture.",
        },
        {
          number: "02",
          title: "AI Integration",
          description:
            "Connect model capabilities to the application workflow.",
        },
        {
          number: "03",
          title: "Data & Knowledge Integration",
          description:
            "Connect relevant information and retrieval systems where required.",
        },
        {
          number: "04",
          title: "Evaluation",
          description:
            "Create practical evaluation examples and review criteria.",
        },
        {
          number: "05",
          title: "Production Development",
          description:
            "Build the application and supporting backend systems.",
        },
        {
          number: "06",
          title: "Deployment & Iteration",
          description:
            "Support deployment and continued improvement based on observed results.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "Before the system goes live, we ask better questions",
      description:
        "A plausible AI response is not automatically a useful application result.",

      items: [
        {
          title: "Task performance",
          description:
            "Does the system actually solve the task it was designed for?",
        },
        {
          title: "Source support",
          description:
            "Is the result supported by the available information when grounding is required?",
        },
        {
          title: "Consistency",
          description:
            "Does the system produce acceptable results across representative examples?",
        },
        {
          title: "Failure behaviour",
          description:
            "What happens when the input is unclear, information is missing or the model cannot complete the task?",
        },
        {
          title: "Latency & cost",
          description:
            "Can the system operate within the response-time and cost requirements of the application?",
        },
        {
          title: "Access control",
          description:
            "Does the application enforce the permissions required around information and actions?",
        },
      ],
    },

    relatedServices: {
      title: "Build this capability with Mentoroid",
      description:
        "Explore the services that can turn an AI capability into a complete application.",

      items: [
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
        {
          title: "Custom Chatbots",
          href: "/services/custom-chatbots",
        },
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
      ],
    },

    faq: [
      {
        question: "Is Generative AI suitable for every workflow?",
        answer:
          "No. Predictable rules, a standard database query or a conventional interface may be sufficient. The approach should follow the task requirements and what can be maintained.",
      },
      {
        question: "Does connecting documents make every answer correct?",
        answer:
          "No. Source quality, retrieval and generation can each fail. The system should evaluate whether an answer is supported and handle missing information appropriately.",
      },
      {
        question: "Should we always use the newest model?",
        answer:
          "Model choice should follow the task and evaluation. A change is useful when it improves the relevant result within acceptable operating constraints.",
      },
      {
        question: "Can you work with our existing application?",
        answer:
          "Yes. Existing systems can be assessed as part of the technical scope, beginning with a non-sensitive overview of the application and its requirements.",
      },
      {
        question: "What belongs in the first version?",
        answer:
          "A defined task, usable interface, appropriate source and permissions plan where needed, and a practical evaluation method.",
      },
    ],

    finalCTA: {
      eyebrow: "READY TO BUILD?",
      title: "Have a Generative AI use case?",
      description:
        "Describe the task, the systems involved and the result you need. Start with a non-sensitive project overview.",
      label: "Discuss your GenAI use case",
      href: "/contact?topic=EXP01",
    },
  },

  /* ======================================================================== */
  /* 02 — AI AGENTS                                                           */
  /* ======================================================================== */

  "ai-agents": {
    slug: "ai-agents",
    number: "02",
    category: "AI Engineering",

    shortTitle: "AI Agents",

    heroLabel: "AI AGENTS / EXPERTISE",

    title:
      "AI agents that turn instructions into meaningful actions",

    description:
      "AI agents can connect reasoning capabilities with tools and business systems. The engineering challenge is to define what the agent can do, when it can act and where human or application controls remain necessary.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=AI-AGENTS",
    heroImage: "/assets/expertise/ai-agents/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Tool use",
        description:
          "Connect AI systems with APIs, databases and application tools.",
      },
      {
        number: "02",
        title: "Task orchestration",
        description:
          "Break defined objectives into controlled steps and actions.",
      },
      {
        number: "03",
        title: "Workflow execution",
        description:
          "Move supported tasks through business processes using defined rules.",
      },
      {
        number: "04",
        title: "Context management",
        description:
          "Maintain the relevant information required across a multi-step interaction.",
      },
      {
        number: "05",
        title: "Human handoff",
        description:
          "Escalate sensitive, uncertain or unsupported cases to the appropriate person.",
      },
      {
        number: "06",
        title: "Action control",
        description:
          "Keep permissions, approvals and action limits inside the application layer.",
      },
    ],

    whatWeBuild: {
      title: "Build AI that can reason, act and get work done",
      description:
        "Agent systems should be designed around a real workflow rather than treated as unrestricted autonomous software.",

      items: [
        {
          number: "01",
          title: "Customer Support Agents",
          description:
            "Assist users, retrieve information and escalate cases when required.",
          image: "/assets/expertise/ai-agents/customer-support-agents.webp",
        },
        {
          number: "02",
          title: "Sales Agents",
          description:
            "Support lead qualification, research and controlled follow-up workflows.",
          image: "/assets/expertise/ai-agents/sales-agents.webp",
        },
        {
          number: "03",
          title: "Internal Operations Agents",
          description:
            "Help teams execute repetitive information and system-based tasks.",
          image: "/assets/expertise/ai-agents/internal-operations-agents.webp",
        },
        {
          number: "04",
          title: "Research Agents",
          description:
            "Collect and organise relevant information through defined research workflows.",
          image: "/assets/expertise/ai-agents/research-agents.webp",
        },
        {
          number: "05",
          title: "Workflow Agents",
          description:
            "Connect AI reasoning with business tools and repeatable processes.",
          image: "/assets/expertise/ai-agents/workflow-agents.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Give an agent a job, not unlimited autonomy",
      description:
        "A reliable agent starts with clear boundaries around its task, tools, permissions and failure behaviour.",

      steps: [
        {
          number: "01",
          title: "Define the objective",
          description:
            "Identify the outcome the agent is expected to achieve.",
        },
        {
          number: "02",
          title: "Map the workflow",
          description:
            "Understand the systems, people, decisions and dependencies involved.",
        },
        {
          number: "03",
          title: "Select tools",
          description:
            "Define which APIs, databases or application functions the agent can access.",
        },
        {
          number: "04",
          title: "Set controls",
          description:
            "Define permissions, approvals, limits and escalation conditions.",
        },
        {
          number: "05",
          title: "Evaluate",
          description:
            "Test successful paths, ambiguous requests and incorrect tool actions.",
        },
        {
          number: "06",
          title: "Operate",
          description:
            "Monitor agent behaviour and improve the workflow using observed results.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "Agents connect models to systems",
      description:
        "The stack typically combines models, orchestration, APIs, data and application controls.",

      groups: [
        {
          title: "Agent Layer",
          items: [
            "LLMs",
            "Tool Calling",
            "Structured Outputs",
            "Context Management",
          ],
        },
        {
          title: "Orchestration",
          items: [
            "Agent Workflows",
            "State Management",
            "Task Routing",
            "Human-in-the-loop",
          ],
        },
        {
          title: "Integration",
          items: [
            "REST APIs",
            "Webhooks",
            "Databases",
            "Business Systems",
          ],
        },
        {
          title: "Application",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "SYSTEM ARCHITECTURE",
      title: "Reasoning connected to controlled action",

      description:
        "An agent sits between the user's objective and the tools it is permitted to use.",

      nodes: [
        {
          id: "objective",
          title: "User Objective",
          description: "The outcome the user wants to achieve.",
        },
        {
          id: "agent",
          title: "Agent",
          description: "Interprets the objective and selects the next supported step.",
        },
        {
          id: "tools",
          title: "Tools",
          description: "APIs, databases and application actions.",
        },
        {
          id: "controls",
          title: "Controls",
          description: "Permissions, validation and approval requirements.",
        },
        {
          id: "workflow",
          title: "Workflow",
          description: "The business process receiving the action.",
        },
        {
          id: "handoff",
          title: "Human Handoff",
          description: "Escalation when the agent cannot safely continue.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Where AI agents can support business workflows",

      description:
        "Agentic systems are most useful when multiple steps, tools or decisions are involved.",

      items: [
        {
          number: "01",
          title: "Lead Qualification",
          description:
            "Collect information, apply qualification rules and route leads.",
        },
        {
          number: "02",
          title: "Customer Support",
          description:
            "Retrieve information, assist customers and escalate unsupported cases.",
        },
        {
          number: "03",
          title: "Sales Assistance",
          description:
            "Prepare research, summaries and follow-up actions for sales teams.",
        },
        {
          number: "04",
          title: "Business Operations",
          description:
            "Coordinate repetitive tasks across multiple business systems.",
        },
        {
          number: "05",
          title: "Internal Assistance",
          description:
            "Help employees find information and complete defined internal workflows.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "An agent that fits the workflow",

      description:
        "The engineering output depends on the use case and can include the following.",

      items: [
        {
          number: "01",
          title: "Agent Architecture",
          description:
            "Define the agent's role, state, tools and boundaries.",
        },
        {
          number: "02",
          title: "Tool Integration",
          description:
            "Connect approved APIs, databases and application actions.",
        },
        {
          number: "03",
          title: "Workflow Design",
          description:
            "Map the business process and supported execution paths.",
        },
        {
          number: "04",
          title: "Control Layer",
          description:
            "Implement validation, permissions, approvals and escalation.",
        },
        {
          number: "05",
          title: "Evaluation",
          description:
            "Test tool selection, workflow execution and failure cases.",
        },
        {
          number: "06",
          title: "Deployment",
          description:
            "Move the agent into a controlled production environment.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "An agent should know when to act — and when not to",

      description:
        "Evaluation needs to cover both the quality of the reasoning and the consequences of the actions it takes.",

      items: [
        {
          title: "Task completion",
          description:
            "Does the agent complete the intended workflow successfully?",
        },
        {
          title: "Tool selection",
          description:
            "Does it choose the appropriate tool for the task?",
        },
        {
          title: "Action safety",
          description:
            "Does the application prevent unsupported or unauthorised actions?",
        },
        {
          title: "Escalation",
          description:
            "Does the agent recognise when human involvement is required?",
        },
        {
          title: "Failure recovery",
          description:
            "Can incomplete or failed operations be identified and handled?",
        },
      ],
    },

    relatedServices: {
      title: "Build agentic systems with Mentoroid",

      description:
        "Combine AI engineering with automation, application development and integration.",

      items: [
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
        {
          title: "Custom Chatbots",
          href: "/services/custom-chatbots",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
      ],
    },

    faq: [
      {
        question: "Do AI agents need to be fully autonomous?",
        answer:
          "No. An agent can operate within defined boundaries and involve people when approval, clarification or escalation is required.",
      },
      {
        question: "Can an AI agent access our existing systems?",
        answer:
          "It can be connected to supported systems through appropriate APIs or integration mechanisms, with access controlled by the application.",
      },
      {
        question: "How do you prevent incorrect actions?",
        answer:
          "Permissions, validation, action limits and approval requirements should remain part of the application and integration design.",
      },
      {
        question: "Can an agent work with multiple tools?",
        answer:
          "Yes, when the workflow requires it. Each tool should have a defined purpose, access scope and expected behaviour.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH AI AGENTS",
      title: "Have a workflow that needs intelligent action?",
      description:
        "Tell us what the workflow needs to accomplish, which systems are involved and where human control is required.",
      label: "Discuss your AI agent use case",
      href: "/contact?topic=AI-AGENTS",
    },
  },

  /* ======================================================================== */
  /* 03 — RAG                                                                 */
  /* ======================================================================== */

  "rag": {
    slug: "rag",
    number: "03",
    category: "AI Engineering",

    shortTitle: "RAG Systems",

    heroLabel: "RAG SYSTEMS / EXPERTISE",

    title: "RAG systems that transform into reliable answers",

    description:
      "Retrieval augmented generation, or RAG, retrieves relevant information from selected sources to help a model answer a question. It is useful when the answer depends on business information that needs to remain identifiable and maintainable.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=EXP02",
    heroImage: "/assets/expertise/rag/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Knowledge retrieval",
        description:
          "Retrieve relevant information from selected sources before generating an answer.",
      },
      {
        number: "02",
        title: "Document search",
        description:
          "Make business documents available through a structured retrieval workflow.",
      },
      {
        number: "03",
        title: "Grounded answers",
        description:
          "Provide model context from selected information rather than relying only on model memory.",
      },
      {
        number: "04",
        title: "Source references",
        description:
          "Keep supporting information identifiable where the application requires it.",
      },
      {
        number: "05",
        title: "Permission-aware retrieval",
        description:
          "Keep source access aligned with the permissions of the user or application.",
      },
      {
        number: "06",
        title: "Knowledge maintenance",
        description:
          "Account for source updates, changes and missing information.",
      },
    ],

    whatWeBuild: {
      title: "Connect AI to the knowledge your business already has",
      description:
        "RAG is useful when AI answers depend on information that needs to remain identifiable, maintainable and retrievable.",

      items: [
        {
          number: "01",
          title: "Internal Knowledge Assistants",
          description:
            "Help teams find and understand information from approved internal sources.",
          image: "/assets/expertise/rag/internal-knowledge-assistants.webp",
        },
        {
          number: "02",
          title: "AI Support Systems",
          description:
            "Ground customer-facing answers in selected product or business information.",
          image: "/assets/expertise/rag/ai-support-systems.webp",
        },
        {
          number: "03",
          title: "Document Q&A",
          description:
            "Allow users to ask questions against selected document collections.",
          image: "/assets/expertise/rag/document-qa.webp",
        },
        {
          number: "04",
          title: "Enterprise Search",
          description:
            "Combine retrieval with AI-generated explanations over relevant information.",
          image: "/assets/expertise/rag/enterprise-search.webp",
        },
        {
          number: "05",
          title: "Knowledge Workflows",
          description:
            "Bring retrieved information into broader AI and business processes.",
          image: "/assets/expertise/rag/knowledge-workflows.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Retrieval quality comes before answer quality",

      description:
        "A useful RAG system depends on the sources, retrieval process and instructions used to produce the final answer.",

      steps: [
        {
          number: "01",
          title: "Map the knowledge",
          description:
            "Identify the sources the application is expected to use.",
        },
        {
          number: "02",
          title: "Prepare the sources",
          description:
            "Structure and prepare information so relevant content can be retrieved.",
        },
        {
          number: "03",
          title: "Test retrieval",
          description:
            "Evaluate whether relevant information is being retrieved for representative questions.",
        },
        {
          number: "04",
          title: "Generate",
          description:
            "Supply retrieved context to the model using defined instructions.",
        },
        {
          number: "05",
          title: "Control access",
          description:
            "Keep permissions, source updates and revoked information in scope.",
        },
        {
          number: "06",
          title: "Evaluate",
          description:
            "Test both retrieval and generated answers against practical examples.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "The retrieval layer behind grounded AI",

      description:
        "RAG systems combine source preparation, embeddings, retrieval, application logic and model generation.",

      groups: [
        {
          title: "AI Models",
          items: [
            "Embedding Models",
            "Large Language Models",
            "Reranking Models",
            "Structured Outputs",
          ],
        },
        {
          title: "Retrieval",
          items: [
            "Vector Search",
            "Semantic Search",
            "Hybrid Search",
            "Metadata Filtering",
          ],
        },
        {
          title: "Data",
          items: [
            "Document Processing",
            "Chunking",
            "Embeddings",
            "Knowledge Sources",
          ],
        },
        {
          title: "Application",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "RAG ARCHITECTURE",
      title: "From source to grounded answer",

      description:
        "The answer depends on the complete retrieval and generation sequence.",

      nodes: [
        {
          id: "sources",
          title: "Knowledge Sources",
          description:
            "Approved documents, records or other information.",
        },
        {
          id: "ingestion",
          title: "Ingestion",
          description:
            "Prepare and index selected information.",
        },
        {
          id: "retrieval",
          title: "Retrieval",
          description:
            "Find information relevant to the user's question.",
        },
        {
          id: "context",
          title: "Context",
          description:
            "Supply retrieved information to the model.",
        },
        {
          id: "generation",
          title: "Generation",
          description:
            "Produce an answer using the selected context.",
        },
        {
          id: "response",
          title: "Response",
          description:
            "Return the answer with appropriate source information.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Where RAG can make business information easier to use",

      description:
        "RAG is particularly useful when answers depend on information that changes over time.",

      items: [
        {
          number: "01",
          title: "Internal Knowledge",
          description:
            "Help employees find information across approved internal sources.",
        },
        {
          number: "02",
          title: "Customer Support",
          description:
            "Ground support answers in product, policy and business information.",
        },
        {
          number: "03",
          title: "Document Intelligence",
          description:
            "Allow users to search and question selected document collections.",
        },
        {
          number: "04",
          title: "Policy Assistance",
          description:
            "Help users navigate defined policies and internal information.",
        },
        {
          number: "05",
          title: "Research",
          description:
            "Retrieve relevant material and organise it into useful responses.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "A knowledge system designed around your sources",

      description:
        "The scope can include the retrieval layer, AI layer and application surrounding it.",

      items: [
        {
          number: "01",
          title: "Knowledge Architecture",
          description:
            "Map sources, retrieval requirements and information boundaries.",
        },
        {
          number: "02",
          title: "Source Preparation",
          description:
            "Prepare documents and information for retrieval.",
        },
        {
          number: "03",
          title: "Retrieval Layer",
          description:
            "Build search and retrieval around relevant information.",
        },
        {
          number: "04",
          title: "AI Answer Layer",
          description:
            "Connect retrieved context to model generation.",
        },
        {
          number: "05",
          title: "Permissions & Updates",
          description:
            "Account for access requirements and changing information.",
        },
        {
          number: "06",
          title: "Evaluation",
          description:
            "Test retrieval relevance and answer quality separately.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "A grounded answer starts with the right information",

      description:
        "RAG should be evaluated as a retrieval system and as an answer-generation system.",

      items: [
        {
          title: "Retrieval relevance",
          description:
            "Does the system retrieve the information needed for the question?",
        },
        {
          title: "Source quality",
          description:
            "Are the underlying sources appropriate, current and maintained?",
        },
        {
          title: "Answer grounding",
          description:
            "Does the generated answer remain supported by retrieved information?",
        },
        {
          title: "Permission isolation",
          description:
            "Can users retrieve only information they are permitted to access?",
        },
        {
          title: "Missing information",
          description:
            "Does the system handle cases where the available sources cannot answer the question?",
        },
      ],
    },

    relatedServices: {
      title: "Build knowledge systems with Mentoroid",

      description:
        "Connect RAG engineering with AI development, chatbot development and knowledge solutions.",

      items: [
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "Custom Chatbots",
          href: "/services/custom-chatbots",
        },
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
      ],
    },

    faq: [
      {
        question: "Is RAG the same as training an AI model?",
        answer:
          "No. RAG retrieves relevant information at the time of the request and supplies it as context to the model. It is a different approach from training or fine-tuning a model.",
      },
      {
        question: "Does RAG make every answer correct?",
        answer:
          "No. Source quality, retrieval relevance and generation can each fail. The complete system needs practical evaluation.",
      },
      {
        question: "Can RAG work with private company information?",
        answer:
          "Yes, when the system is designed around appropriate access, source handling and application controls.",
      },
      {
        question: "What makes a good RAG system?",
        answer:
          "Relevant sources, useful retrieval, appropriate context, clear permissions and evaluation of both retrieval and generated answers.",
      },
      {
        question: "Can you work with our existing knowledge base?",
        answer:
          "Yes. Existing sources can be assessed as part of the technical scope and mapped into an appropriate retrieval approach.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH RAG",
      title: "Have knowledge your AI needs to understand?",
      description:
        "Describe the information sources, users and result you need. Start with a non-sensitive project overview.",
      label: "Discuss your knowledge sources",
      href: "/contact?topic=EXP02",
    },
  },

  /* ======================================================================== */
  /* 04 — MACHINE LEARNING                                                    */
  /* ======================================================================== */

  "machine-learning": {
    slug: "machine-learning",
    number: "04",
    category: "AI Engineering",

    shortTitle: "Machine Learning",

    heroLabel: "MACHINE LEARNING / EXPERTISE",

    title:
      "Machine learning that turns data into smarter predictions",

    description:
      "Machine learning can identify patterns in historical data and produce predictions for defined tasks. The engineering work is to connect representative data, suitable features and meaningful evaluation to the decision the system supports.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=MACHINE-LEARNING",
    heroImage: "/assets/expertise/machine-learning/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Classification",
        description:
          "Assign inputs to defined categories based on learned patterns.",
      },
      {
        number: "02",
        title: "Regression",
        description:
          "Estimate continuous outcomes from historical and contextual information.",
      },
      {
        number: "03",
        title: "Forecasting",
        description:
          "Use historical patterns to support future-oriented predictions.",
      },
      {
        number: "04",
        title: "Anomaly Detection",
        description:
          "Identify observations that differ from expected patterns.",
      },
      {
        number: "05",
        title: "Recommendation",
        description:
          "Rank or suggest relevant items based on available signals.",
      },
      {
        number: "06",
        title: "Prediction Systems",
        description:
          "Turn model outputs into useful application or business decisions.",
      },
    ],

    whatWeBuild: {
      title: "Turn business data into predictions you can act on",

      description:
        "Machine learning is most useful when the prediction has a clear purpose and measurable outcome.",

      items: [
        {
          number: "01",
          title: "Demand Prediction",
          description:
            "Estimate future demand from historical and contextual information.",
          image: "/assets/expertise/machine-learning/demand-prediction.webp",
        },
        {
          number: "02",
          title: "Customer Analytics",
          description:
            "Identify patterns that support segmentation, retention or engagement decisions.",
          image: "/assets/expertise/machine-learning/customer-analytics.webp",
        },
        {
          number: "03",
          title: "Risk Prediction",
          description:
            "Use historical signals to identify defined risk patterns.",
          image: "/assets/expertise/machine-learning/risk-prediction.webp",
        },
        {
          number: "04",
          title: "Recommendation Systems",
          description:
            "Rank relevant products, content or actions for a defined user context.",
          image: "/assets/expertise/machine-learning/recommendation-systems.webp",
        },
        {
          number: "05",
          title: "Anomaly Detection",
          description:
            "Identify unusual patterns in operational or business data.",
          image: "/assets/expertise/machine-learning/anomaly-detection.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Start with the decision, then work backwards to the model",

      description:
        "A useful ML system depends on the data, prediction target, evaluation method and decision around the result.",

      steps: [
        {
          number: "01",
          title: "Define the outcome",
          description:
            "Identify what needs to be predicted and how the result will be used.",
        },
        {
          number: "02",
          title: "Understand the data",
          description:
            "Review available data, quality, coverage and representative conditions.",
        },
        {
          number: "03",
          title: "Prepare features",
          description:
            "Transform useful signals into inputs suitable for the defined task.",
        },
        {
          number: "04",
          title: "Train & compare",
          description:
            "Evaluate appropriate models against a consistent methodology.",
        },
        {
          number: "05",
          title: "Validate",
          description:
            "Test performance on representative data and relevant failure cases.",
        },
        {
          number: "06",
          title: "Integrate",
          description:
            "Connect the model output to the application or business workflow.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "From data preparation to production prediction",

      description:
        "Machine learning systems combine data processing, modelling, evaluation and application integration.",

      groups: [
        {
          title: "Programming",
          items: [
            "Python",
            "SQL",
            "TypeScript",
          ],
        },
        {
          title: "Data",
          items: [
            "Pandas",
            "NumPy",
            "SQL Databases",
            "Data Pipelines",
          ],
        },
        {
          title: "Machine Learning",
          items: [
            "Scikit-learn",
            "XGBoost",
            "Feature Engineering",
            "Model Evaluation",
          ],
        },
        {
          title: "Application",
          items: [
            "APIs",
            "Next.js",
            "Node.js",
            "Python Services",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "ML ARCHITECTURE",
      title: "Data becomes useful when it connects to a decision",

      description:
        "A production ML system extends beyond model training.",

      nodes: [
        {
          id: "data",
          title: "Data",
          description: "Historical and contextual information.",
        },
        {
          id: "features",
          title: "Features",
          description: "Useful signals prepared for the model.",
        },
        {
          id: "model",
          title: "Model",
          description: "Learns patterns from representative data.",
        },
        {
          id: "prediction",
          title: "Prediction",
          description: "Produces the defined model output.",
        },
        {
          id: "application",
          title: "Application",
          description: "Uses the prediction inside a workflow.",
        },
        {
          id: "decision",
          title: "Decision",
          description: "The business or user decision supported by the result.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Machine learning for measurable business decisions",

      description:
        "The strongest use cases connect a prediction to an action or decision.",

      items: [
        {
          number: "01",
          title: "Demand Forecasting",
          description:
            "Support inventory, planning and operational decisions.",
        },
        {
          number: "02",
          title: "Customer Prediction",
          description:
            "Identify patterns in customer behaviour and engagement.",
        },
        {
          number: "03",
          title: "Risk Analysis",
          description:
            "Support defined risk assessment workflows.",
        },
        {
          number: "04",
          title: "Recommendation",
          description:
            "Rank relevant products, content or actions.",
        },
        {
          number: "05",
          title: "Operational Analytics",
          description:
            "Identify patterns and anomalies in business operations.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "A prediction system that can operate beyond the notebook",

      description:
        "The scope can cover the complete path from data to application.",

      items: [
        {
          number: "01",
          title: "Data Assessment",
          description:
            "Review available data and its suitability for the intended task.",
        },
        {
          number: "02",
          title: "Feature Strategy",
          description:
            "Define useful signals and preparation requirements.",
        },
        {
          number: "03",
          title: "Model Development",
          description:
            "Develop and compare appropriate model approaches.",
        },
        {
          number: "04",
          title: "Evaluation",
          description:
            "Measure performance against representative data and requirements.",
        },
        {
          number: "05",
          title: "API Integration",
          description:
            "Expose predictions through the application or required systems.",
        },
        {
          number: "06",
          title: "Monitoring",
          description:
            "Track model behaviour and changes in the underlying data.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "A strong model is one that performs on the right data",

      description:
        "Model performance needs to be evaluated in relation to the decision it supports.",

      items: [
        {
          title: "Data quality",
          description:
            "Is the available data representative and sufficiently reliable?",
        },
        {
          title: "Model performance",
          description:
            "Does the model perform against the relevant evaluation criteria?",
        },
        {
          title: "Generalisation",
          description:
            "Does performance remain useful beyond the examples used during development?",
        },
        {
          title: "Error consequences",
          description:
            "What happens when the model produces an incorrect prediction?",
        },
        {
          title: "Operational behaviour",
          description:
            "Can the model be served, monitored and updated appropriately?",
        },
      ],
    },

    relatedServices: {
      title: "Build machine learning systems with Mentoroid",

      description:
        "Connect ML engineering with application development, automation and AI solutions.",

      items: [
        {
          title: "ML Model Development",
          href: "/services/ml-model-development",
        },
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
      ],
    },

    faq: [
      {
        question: "What data do we need before starting an ML project?",
        answer:
          "The requirements depend on the task, but the first step is understanding the target outcome, available data, quality and representative conditions.",
      },
      {
        question: "Can you work with our existing data?",
        answer:
          "Yes. Existing data can be assessed for relevance, quality, coverage and suitability for the intended prediction task.",
      },
      {
        question: "How do you measure model performance?",
        answer:
          "The evaluation method depends on the task and decision being supported. The relevant metrics and representative examples should be agreed before development expands.",
      },
      {
        question: "Can an ML model be integrated into our existing software?",
        answer:
          "Yes. A model can be exposed through an appropriate service or integrated into an existing application architecture.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH MACHINE LEARNING",
      title: "Have a prediction your business needs?",
      description:
        "Tell us what you need to predict, what data you have and what decision the result needs to support.",
      label: "Discuss your ML use case",
      href: "/contact?topic=MACHINE-LEARNING",
    },
  },

  /* ======================================================================== */
  /* 05 — DEEP LEARNING                                                       */
  /* ======================================================================== */

  "deep-learning": {
    slug: "deep-learning",
    number: "05",
    category: "Advanced Systems",

    shortTitle: "Deep Learning",

    heroLabel: "DEEP LEARNING / EXPERTISE",

    title:
      "Deep learning that uncovers patterns in complex data",

    description:
      "Deep learning can learn complex representations from large or high-dimensional datasets. The engineering work is to match the model architecture, data and training process to the task the application needs to solve.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=DEEP-LEARNING",
    heroImage: "/assets/expertise/deep-learning/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Representation Learning",
        description:
          "Learn useful representations from complex or high-dimensional data.",
      },
      {
        number: "02",
        title: "Image Models",
        description:
          "Develop neural models for image-based classification, detection and related tasks.",
      },
      {
        number: "03",
        title: "Sequence Models",
        description:
          "Work with sequential information such as text, time series or events.",
      },
      {
        number: "04",
        title: "Model Training",
        description:
          "Develop and evaluate task-specific neural network models.",
      },
      {
        number: "05",
        title: "Transfer Learning",
        description:
          "Use existing learned representations where they are appropriate for the task.",
      },
      {
        number: "06",
        title: "Inference Systems",
        description:
          "Connect trained models to applications and production workflows.",
      },
    ],

    whatWeBuild: {
      title: "Build models for complex data and difficult problems",

      description:
        "Deep learning is considered when the task and data justify the additional model complexity.",

      items: [
        {
          number: "01",
          title: "Image Intelligence",
          description:
            "Build neural systems for image-based classification, detection or recognition tasks.",
          image: "/assets/expertise/deep-learning/image-intelligence.webp",
        },
        {
          number: "02",
          title: "Text Intelligence",
          description:
            "Develop models for defined language or sequence-processing tasks.",
          image: "/assets/expertise/deep-learning/text-intelligence.webp",
        },
        {
          number: "03",
          title: "Pattern Recognition",
          description:
            "Learn complex patterns from high-dimensional data.",
          image: "/assets/expertise/deep-learning/pattern-recognition.webp",
        },
        {
          number: "04",
          title: "Forecasting Models",
          description:
            "Use neural approaches for selected sequential or time-dependent problems.",
          image: "/assets/expertise/deep-learning/forecasting-models.webp",
        },
        {
          number: "05",
          title: "Custom AI Models",
          description:
            "Develop task-specific neural models when conventional approaches are insufficient.",
          image: "/assets/expertise/deep-learning/custom-ai-models.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Complex models still need a clearly defined task",

      description:
        "Deep learning development starts with the problem and data before architecture selection.",

      steps: [
        {
          number: "01",
          title: "Define",
          description:
            "Identify the task, output and success criteria.",
        },
        {
          number: "02",
          title: "Assess data",
          description:
            "Review data volume, quality, representation and labelling requirements.",
        },
        {
          number: "03",
          title: "Choose architecture",
          description:
            "Select an appropriate model approach for the task and constraints.",
        },
        {
          number: "04",
          title: "Train",
          description:
            "Train and compare models using a controlled evaluation process.",
        },
        {
          number: "05",
          title: "Validate",
          description:
            "Evaluate representative examples and important failure cases.",
        },
        {
          number: "06",
          title: "Integrate",
          description:
            "Connect inference to the application or operational workflow.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "Deep learning from training to inference",

      description:
        "Deep learning systems combine data, model frameworks, training infrastructure and application integration.",

      groups: [
        {
          title: "Frameworks",
          items: [
            "PyTorch",
            "TensorFlow",
            "Neural Network Architectures",
          ],
        },
        {
          title: "Data",
          items: [
            "NumPy",
            "Pandas",
            "Data Pipelines",
            "Dataset Preparation",
          ],
        },
        {
          title: "Training",
          items: [
            "Model Training",
            "Transfer Learning",
            "Hyperparameter Tuning",
            "Evaluation",
          ],
        },
        {
          title: "Application",
          items: [
            "Python",
            "APIs",
            "Node.js",
            "Next.js",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "DEEP LEARNING ARCHITECTURE",
      title: "From data to trained representation to application",

      description:
        "The model is part of a larger training and inference pipeline.",

      nodes: [
        {
          id: "dataset",
          title: "Dataset",
          description: "Representative examples for the task.",
        },
        {
          id: "preprocessing",
          title: "Preprocessing",
          description: "Prepare inputs for model training and inference.",
        },
        {
          id: "model",
          title: "Neural Model",
          description: "Learns representations and task-specific patterns.",
        },
        {
          id: "training",
          title: "Training",
          description: "Optimise the model against the defined objective.",
        },
        {
          id: "inference",
          title: "Inference",
          description: "Generate predictions on new inputs.",
        },
        {
          id: "application",
          title: "Application",
          description: "Use predictions inside the product or workflow.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Deep learning for complex data problems",

      description:
        "The right use case depends on the task, data and operating requirements.",

      items: [
        {
          number: "01",
          title: "Image Recognition",
          description:
            "Learn visual patterns for defined classification or recognition tasks.",
        },
        {
          number: "02",
          title: "Object Detection",
          description:
            "Identify and locate defined objects in images or video.",
        },
        {
          number: "03",
          title: "Text Processing",
          description:
            "Support selected language-processing and sequence tasks.",
        },
        {
          number: "04",
          title: "Time-Series Prediction",
          description:
            "Model complex patterns across sequential data.",
        },
        {
          number: "05",
          title: "Custom AI Research",
          description:
            "Explore task-specific neural approaches where conventional models are insufficient.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "From model experimentation to usable inference",

      description:
        "Deep learning projects can cover model development as well as production integration.",

      items: [
        {
          number: "01",
          title: "Problem Definition",
          description:
            "Define the task and model success criteria.",
        },
        {
          number: "02",
          title: "Dataset Strategy",
          description:
            "Assess and prepare representative data.",
        },
        {
          number: "03",
          title: "Model Development",
          description:
            "Develop and evaluate appropriate neural architectures.",
        },
        {
          number: "04",
          title: "Training Pipeline",
          description:
            "Establish repeatable training and evaluation workflows.",
        },
        {
          number: "05",
          title: "Inference Integration",
          description:
            "Connect the trained model to an application or service.",
        },
        {
          number: "06",
          title: "Documentation",
          description:
            "Document model assumptions, evaluation and operating requirements.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "Complexity should earn its place in the system",

      description:
        "Deep learning is useful when the resulting performance justifies the added complexity.",

      items: [
        {
          title: "Representative data",
          description:
            "Does the evaluation data reflect the conditions where the model will operate?",
        },
        {
          title: "Generalisation",
          description:
            "Does the model perform beyond the examples used during training?",
        },
        {
          title: "Failure cases",
          description:
            "Which inputs produce unacceptable results and what are their consequences?",
        },
        {
          title: "Inference requirements",
          description:
            "Can the model meet the latency and infrastructure requirements of the application?",
        },
        {
          title: "Maintainability",
          description:
            "Can the model and data pipeline be updated and evaluated over time?",
        },
      ],
    },

    relatedServices: {
      title: "Build advanced AI systems with Mentoroid",

      description:
        "Connect deep learning with ML development, computer vision and AI application engineering.",

      items: [
        {
          title: "ML Model Development",
          href: "/services/ml-model-development",
        },
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
      ],
    },

    faq: [
      {
        question: "When should we use deep learning instead of traditional machine learning?",
        answer:
          "The choice depends on the task, data characteristics, required performance and operating constraints. More complex models are not automatically better.",
      },
      {
        question: "Do we need a large dataset?",
        answer:
          "Data requirements depend on the task and approach. Existing pretrained models and transfer learning can reduce the amount of task-specific data needed in some cases.",
      },
      {
        question: "Can deep learning models be integrated into existing software?",
        answer:
          "Yes. Trained models can be exposed through an inference service or integrated into an existing application architecture.",
      },
      {
        question: "How do you evaluate a deep learning model?",
        answer:
          "Evaluation depends on the task and includes representative data, relevant metrics and important failure cases.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH DEEP LEARNING",
      title: "Have a complex data problem?",
      description:
        "Tell us about the task, available data and result your application needs.",
      label: "Discuss your deep learning use case",
      href: "/contact?topic=DEEP-LEARNING",
    },
  },

  /* ======================================================================== */
  /* 06 — COMPUTER VISION                                                     */
  /* ======================================================================== */

  "computer-vision": {
    slug: "computer-vision",
    number: "06",
    category: "Advanced Systems",

    shortTitle: "Computer Vision",

    heroLabel: "COMPUTER VISION / EXPERTISE",

    title:
      "	Computer vision that turns images into actionable insights",

    description:
      "Computer vision uses images or video for defined tasks such as object detection and classification. Camera conditions, representative data and the consequences of errors all shape the design of an image-based application.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=EXP03",
    heroImage: "/assets/expertise/computer-vision/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Object Detection",
        description:
          "Identify and locate defined objects within images or video.",
      },
      {
        number: "02",
        title: "Image Classification",
        description:
          "Classify images according to defined categories.",
      },
      {
        number: "03",
        title: "OCR",
        description:
          "Extract useful text information from images and documents.",
      },
      {
        number: "04",
        title: "Visual Inspection",
        description:
          "Identify defined visual conditions within operational environments.",
      },
      {
        number: "05",
        title: "Image Analysis",
        description:
          "Transform visual information into application-ready signals.",
      },
      {
        number: "06",
        title: "Video Analysis",
        description:
          "Process video streams for defined detection and analysis tasks.",
      },
    ],

    whatWeBuild: {
      title: "Turn images and video into useful intelligence",

      description:
        "Vision systems should be designed around the conditions where the camera and model will actually operate.",

      items: [
        {
          number: "01",
          title: "Visual Inspection",
          description:
            "Identify defined visual conditions in controlled operational environments.",
          image: "/assets/expertise/computer-vision/visual-inspection.webp",
        },
        {
          number: "02",
          title: "Object Detection",
          description:
            "Detect and locate relevant objects in images or video.",
          image: "/assets/expertise/computer-vision/object-detection.webp",
        },
        {
          number: "03",
          title: "Document Vision",
          description:
            "Extract useful information from scanned or photographed documents.",
          image: "/assets/expertise/computer-vision/document-vision.webp",
        },
        {
          number: "04",
          title: "Agricultural Vision",
          description:
            "Support image-based analysis of defined agricultural conditions.",
          image: "/assets/expertise/computer-vision/agricultural-vision.webp",
        },
        {
          number: "05",
          title: "Video Intelligence",
          description:
            "Analyse video streams for defined visual events or objects.",
          image: "/assets/expertise/computer-vision/video-intelligence.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Define what the image needs to tell you",

      description:
        "Computer vision performance depends on the task, visual conditions, representative data and consequences of errors.",

      steps: [
        {
          number: "01",
          title: "Define the output",
          description:
            "Identify what the image or video needs to tell the application.",
        },
        {
          number: "02",
          title: "Understand conditions",
          description:
            "Review cameras, lighting, distance, movement and other operating conditions.",
        },
        {
          number: "03",
          title: "Prepare data",
          description:
            "Build representative visual datasets and define labelling requirements.",
        },
        {
          number: "04",
          title: "Train & test",
          description:
            "Develop the appropriate vision model and test representative examples.",
        },
        {
          number: "05",
          title: "Review failures",
          description:
            "Understand which visual conditions produce incorrect results.",
        },
        {
          number: "06",
          title: "Integrate",
          description:
            "Connect the vision output to the application or operational workflow.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "From pixels to application signals",

      description:
        "Computer vision systems combine image processing, models, data and application integration.",

      groups: [
        {
          title: "Vision",
          items: [
            "OpenCV",
            "Image Processing",
            "Object Detection",
            "Image Classification",
          ],
        },
        {
          title: "AI Models",
          items: [
            "Deep Learning",
            "Computer Vision Models",
            "Transfer Learning",
            "Model Evaluation",
          ],
        },
        {
          title: "Data",
          items: [
            "Image Datasets",
            "Video Data",
            "Data Annotation",
            "Dataset Preparation",
          ],
        },
        {
          title: "Application",
          items: [
            "Python",
            "APIs",
            "Next.js",
            "Node.js",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "VISION ARCHITECTURE",
      title: "From camera input to an application decision",

      description:
        "A vision model becomes useful when its output connects reliably to the application.",

      nodes: [
        {
          id: "camera",
          title: "Image / Video",
          description: "Visual input captured under real operating conditions.",
        },
        {
          id: "preprocess",
          title: "Preprocessing",
          description: "Prepare visual data for the model.",
        },
        {
          id: "model",
          title: "Vision Model",
          description: "Detect, classify or analyse the defined visual task.",
        },
        {
          id: "result",
          title: "Result",
          description: "Structured visual information returned by the model.",
        },
        {
          id: "application",
          title: "Application",
          description: "Use the result inside the product or workflow.",
        },
        {
          id: "action",
          title: "Action",
          description: "Trigger the appropriate downstream response.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Computer vision for real-world visual information",

      description:
        "The strongest vision systems are designed around representative conditions and clearly defined outcomes.",

      items: [
        {
          number: "01",
          title: "Agricultural Analysis",
          description:
            "Support defined image-based agricultural analysis tasks.",
        },
        {
          number: "02",
          title: "Visual Inspection",
          description:
            "Identify defined visual conditions in operational environments.",
        },
        {
          number: "03",
          title: "Document Processing",
          description:
            "Extract useful information from images and scanned documents.",
        },
        {
          number: "04",
          title: "Object Detection",
          description:
            "Detect and locate defined objects in visual input.",
        },
        {
          number: "05",
          title: "Video Analysis",
          description:
            "Identify defined objects or visual events within video.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "A vision system designed around its operating conditions",

      description:
        "The scope can include the complete path from visual data to application integration.",

      items: [
        {
          number: "01",
          title: "Vision Task Definition",
          description:
            "Define the required visual output and downstream action.",
        },
        {
          number: "02",
          title: "Data Strategy",
          description:
            "Assess and prepare representative image or video data.",
        },
        {
          number: "03",
          title: "Model Development",
          description:
            "Develop and evaluate an appropriate vision approach.",
        },
        {
          number: "04",
          title: "Failure Analysis",
          description:
            "Review important conditions where the model produces incorrect results.",
        },
        {
          number: "05",
          title: "Application Integration",
          description:
            "Connect model output to the product or operational workflow.",
        },
        {
          number: "06",
          title: "Technical Documentation",
          description:
            "Document model assumptions, evaluation and operating requirements.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "Test vision where the camera will actually operate",

      description:
        "A vision model can perform well in a controlled dataset and still fail under different visual conditions.",

      items: [
        {
          title: "Representative images",
          description:
            "Do evaluation examples reflect the expected operating conditions?",
        },
        {
          title: "Lighting & camera conditions",
          description:
            "How does performance change with realistic visual variation?",
        },
        {
          title: "Detection quality",
          description:
            "Does the model identify the intended objects or conditions accurately enough?",
        },
        {
          title: "Failure consequences",
          description:
            "What happens when the model misses or incorrectly identifies something?",
        },
        {
          title: "Application behaviour",
          description:
            "Does the application respond appropriately to the model output?",
        },
      ],
    },

    relatedServices: {
      title: "Build computer vision solutions with Mentoroid",

      description:
        "Connect vision engineering with ML development, AI development and application engineering.",

      items: [
        {
          title: "ML Model Development",
          href: "/services/ml-model-development",
        },
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "AI SaaS Development",
          href: "/services/ai-saas-development",
        },
      ],
    },

    faq: [
      {
        question: "Can you work with our existing images?",
        answer:
          "Yes. Existing images can be reviewed for relevance, quality, coverage and whether they represent the conditions where the system will operate.",
      },
      {
        question: "Can you work with existing cameras?",
        answer:
          "Camera compatibility depends on the task and operating conditions. The camera setup should be assessed alongside the required visual output.",
      },
      {
        question: "How do you report computer vision performance?",
        answer:
          "Performance should be evaluated against representative visual data and metrics appropriate to the defined task.",
      },
      {
        question: "Can computer vision be used in safety-critical systems?",
        answer:
          "Potential safety-critical use requires additional domain-specific validation, risk assessment and appropriate certification where applicable. A general computer vision model should not be treated as a safety certification.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH COMPUTER VISION",
      title: "Have an image-based problem to solve?",
      description:
        "Tell us what the image needs to reveal, the conditions where it will operate and the result your application needs.",
      label: "Discuss your image-based use case",
      href: "/contact?topic=EXP03",
    },
  },

  /* ======================================================================== */
  /* 07 — PREDICTIVE ANALYTICS                                                */
  /* ======================================================================== */

  "predictive-analytics": {
    slug: "predictive-analytics",
    number: "07",
    category: "Advanced Systems",

    shortTitle: "Predictive Analytics",

    heroLabel: "PREDICTIVE ANALYTICS / EXPERTISE",

    title:
      "Predictive analytics that turns data into useful decisions",

    description:
      "Predictive analytics uses historical and contextual information to estimate future outcomes, identify patterns and support decisions. The engineering work is to connect the prediction to the business question and evaluate it against realistic conditions.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=PREDICTIVE-ANALYTICS",
    heroImage: "/assets/expertise/predictive-analytics/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Forecasting",
        description:
          "Estimate future values using historical patterns and relevant context.",
      },
      {
        number: "02",
        title: "Trend Analysis",
        description:
          "Identify meaningful patterns across historical and operational data.",
      },
      {
        number: "03",
        title: "Risk Prediction",
        description:
          "Support defined risk-related decisions with predictive signals.",
      },
      {
        number: "04",
        title: "Customer Prediction",
        description:
          "Identify patterns that can support retention, engagement or segmentation.",
      },
      {
        number: "05",
        title: "Demand Analytics",
        description:
          "Support planning using historical demand and contextual information.",
      },
      {
        number: "06",
        title: "Decision Support",
        description:
          "Turn predictive outputs into useful business workflows.",
      },
    ],

    whatWeBuild: {
      title: "Turn historical data into better business decisions",

      description:
        "Predictive systems become useful when their output supports a clearly defined business decision.",

      items: [
        {
          number: "01",
          title: "Demand Forecasting",
          description:
            "Support planning and inventory decisions using historical demand patterns.",
          image: "/assets/expertise/predictive-analytics/demand-forecasting.webp",
        },
        {
          number: "02",
          title: "Sales Forecasting",
          description:
            "Estimate future sales outcomes using historical and contextual information.",
          image: "/assets/expertise/predictive-analytics/sales-forecasting.webp",
        },
        {
          number: "03",
          title: "Customer Analytics",
          description:
            "Identify patterns that support retention and engagement decisions.",
          image: "/assets/expertise/predictive-analytics/customer-analytics.webp",
        },
        {
          number: "04",
          title: "Operational Forecasting",
          description:
            "Support operational planning using historical and current signals.",
          image: "/assets/expertise/predictive-analytics/operational-forecasting.webp",
        },
        {
          number: "05",
          title: "Risk Analytics",
          description:
            "Support defined risk assessment workflows using predictive signals.",
          image: "/assets/expertise/predictive-analytics/risk-analytics.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Start with the decision the prediction needs to support",

      description:
        "Predictive analytics is not only about producing a forecast. It is about making the result useful to the people and systems acting on it.",

      steps: [
        {
          number: "01",
          title: "Define the question",
          description:
            "Identify the business decision and outcome that needs support.",
        },
        {
          number: "02",
          title: "Understand the data",
          description:
            "Review historical coverage, quality and relevant contextual information.",
        },
        {
          number: "03",
          title: "Build the signal",
          description:
            "Prepare useful variables and features for the predictive task.",
        },
        {
          number: "04",
          title: "Model",
          description:
            "Develop and compare appropriate predictive approaches.",
        },
        {
          number: "05",
          title: "Evaluate",
          description:
            "Test performance against realistic conditions and important errors.",
        },
        {
          number: "06",
          title: "Operationalise",
          description:
            "Connect predictions to the decision or workflow they support.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "From historical data to actionable prediction",

      description:
        "Predictive analytics combines data preparation, statistical or machine learning methods and application integration.",

      groups: [
        {
          title: "Data",
          items: [
            "Python",
            "Pandas",
            "NumPy",
            "SQL",
          ],
        },
        {
          title: "Analytics",
          items: [
            "Statistical Analysis",
            "Time-Series Analysis",
            "Feature Engineering",
            "Data Exploration",
          ],
        },
        {
          title: "Machine Learning",
          items: [
            "Scikit-learn",
            "XGBoost",
            "Regression",
            "Forecasting Models",
          ],
        },
        {
          title: "Application",
          items: [
            "APIs",
            "Next.js",
            "Node.js",
            "Dashboards",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "PREDICTIVE SYSTEM",
      title: "Prediction becomes valuable when it reaches the decision",

      description:
        "The model is one layer in a larger predictive analytics workflow.",

      nodes: [
        {
          id: "historical",
          title: "Historical Data",
          description: "Past events, outcomes and contextual information.",
        },
        {
          id: "features",
          title: "Signals",
          description: "Relevant variables prepared for analysis.",
        },
        {
          id: "model",
          title: "Prediction Model",
          description: "Estimates the defined outcome.",
        },
        {
          id: "forecast",
          title: "Prediction",
          description: "The output delivered by the model.",
        },
        {
          id: "dashboard",
          title: "Application",
          description: "Makes the result understandable and accessible.",
        },
        {
          id: "decision",
          title: "Business Decision",
          description: "The action or planning decision supported by the result.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Predictive analytics across business operations",

      description:
        "The right predictive system depends on the decision, available information and cost of being wrong.",

      items: [
        {
          number: "01",
          title: "Demand Forecasting",
          description:
            "Estimate future demand to support planning and inventory decisions.",
        },
        {
          number: "02",
          title: "Sales Analytics",
          description:
            "Support sales planning with historical and contextual predictions.",
        },
        {
          number: "03",
          title: "Customer Retention",
          description:
            "Identify patterns associated with defined retention outcomes.",
        },
        {
          number: "04",
          title: "Financial Planning",
          description:
            "Support defined forecasting and planning workflows.",
        },
        {
          number: "05",
          title: "Operational Planning",
          description:
            "Use historical patterns to improve planning decisions.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "A predictive system designed for decisions",

      description:
        "The engagement can cover analysis, model development and application integration.",

      items: [
        {
          number: "01",
          title: "Data Assessment",
          description:
            "Review available data and its relevance to the prediction task.",
        },
        {
          number: "02",
          title: "Predictive Strategy",
          description:
            "Define the prediction target, inputs and evaluation approach.",
        },
        {
          number: "03",
          title: "Model Development",
          description:
            "Develop and compare suitable predictive approaches.",
        },
        {
          number: "04",
          title: "Forecasting",
          description:
            "Generate useful predictions for the defined business question.",
        },
        {
          number: "05",
          title: "Dashboard / API",
          description:
            "Expose results through an appropriate application interface.",
        },
        {
          number: "06",
          title: "Monitoring",
          description:
            "Track performance as new data and business conditions change.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "A useful prediction is one that survives real conditions",

      description:
        "Predictive performance needs to be considered alongside the consequences of incorrect results.",

      items: [
        {
          title: "Prediction quality",
          description:
            "Does the model perform against appropriate evaluation criteria?",
        },
        {
          title: "Data drift",
          description:
            "Do changes in the underlying data affect model performance?",
        },
        {
          title: "Forecast stability",
          description:
            "Does the system behave reasonably across changing conditions?",
        },
        {
          title: "Business relevance",
          description:
            "Does the prediction actually help the decision it was designed to support?",
        },
        {
          title: "Error consequences",
          description:
            "What is the practical impact when the prediction is wrong?",
        },
      ],
    },

    relatedServices: {
      title: "Turn predictions into working systems",

      description:
        "Combine predictive analytics with ML development, software and automation.",

      items: [
        {
          title: "ML Model Development",
          href: "/services/ml-model-development",
        },
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "Web & Software Development",
          href: "/services/web-software-development",
        },
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
      ],
    },

    faq: [
      {
        question: "What data is required for predictive analytics?",
        answer:
          "Requirements depend on the prediction task. The first step is understanding the outcome, historical coverage, available signals and data quality.",
      },
      {
        question: "Can predictive analytics work with our existing business data?",
        answer:
          "Yes. Existing data can be assessed for relevance, quality and whether it contains useful signals for the defined prediction task.",
      },
      {
        question: "How accurate can a prediction be?",
        answer:
          "There is no universal accuracy level. Performance depends on the task, data, predictability of the outcome and evaluation method.",
      },
      {
        question: "Can predictions be integrated into our existing software?",
        answer:
          "Yes. Predictive outputs can be exposed through APIs, dashboards or application workflows.",
      },
    ],

    finalCTA: {
      eyebrow: "BUILD WITH PREDICTIVE ANALYTICS",
      title: "Have a decision that needs better prediction?",
      description:
        "Tell us what you need to predict, what information is available and what decision the result needs to support.",
      label: "Discuss your predictive use case",
      href: "/contact?topic=PREDICTIVE-ANALYTICS",
    },
  },

  /* ======================================================================== */
  /* 08 — WORKFLOW AUTOMATION                                                 */
  /* ======================================================================== */

  "workflow-automation": {
    slug: "workflow-automation",
    number: "08",
    category: "Advanced Systems",

    shortTitle: "Workflow Automation",

    heroLabel: "WORKFLOW AUTOMATION / EXPERTISE",

    title:
      "Workflow automation turns repetitive tasks into seamless processes",

    description:
      "Workflow automation turns repeatable business processes into connected system flows. The engineering work is to understand the real process, define the required systems and make incomplete or failed operations visible.",

    heroCTA: "Discuss your project",
    heroHref: "/contact?topic=WORKFLOW-AUTOMATION",
    heroImage: "/assets/expertise/workflow-automation/hero.webp",

    capabilities: [
      {
        number: "01",
        title: "Process Automation",
        description:
          "Automate repeatable steps within defined business processes.",
      },
      {
        number: "02",
        title: "API Integration",
        description:
          "Connect business systems through appropriate APIs and integration layers.",
      },
      {
        number: "03",
        title: "Event-driven Workflows",
        description:
          "Trigger actions from defined business events.",
      },
      {
        number: "04",
        title: "Data Synchronisation",
        description:
          "Move and update information between connected systems.",
      },
      {
        number: "05",
        title: "Human Escalation",
        description:
          "Route exceptions and decisions to the responsible people.",
      },
      {
        number: "06",
        title: "Workflow Monitoring",
        description:
          "Make operating state, failures and incomplete work visible.",
      },
    ],

    whatWeBuild: {
      title: "Connect the work, systems and actions ",

      description:
        "Automation works best when the process is understood before individual tasks are connected.",

      items: [
        {
          number: "01",
          title: "Lead Automation",
          description:
            "Capture, qualify, route and update leads across connected systems.",
          image: "/assets/expertise/workflow-automation/lead-automation.webp",
        },
        {
          number: "02",
          title: "Sales Workflows",
          description:
            "Automate repetitive sales operations while keeping ownership visible.",
          image: "/assets/expertise/workflow-automation/sales-workflows.webp",
        },
        {
          number: "03",
          title: "Business Automation",
          description:
            "Connect repetitive internal processes across multiple systems.",
          image: "/assets/expertise/workflow-automation/business-process-automation.webp",
        },
        {
          number: "04",
          title: "Data Workflows",
          description:
            "Move and transform information between defined business systems.",
          image: "/assets/expertise/workflow-automation/data-workflows.webp",
        },
        {
          number: "05",
          title: "AI-Powered Automation",
          description:
            "Combine AI capabilities with deterministic workflow steps where appropriate.",
          image: "/assets/expertise/workflow-automation/ai-powered-automation.webp",
        },
      ],
    },

    approach: {
      eyebrow: "OUR APPROACH",
      title: "Automate the process, not just the task",

      description:
        "A reliable workflow begins with understanding the real process, its systems, ownership and exceptions.",

      steps: [
        {
          number: "01",
          title: "Map",
          description:
            "Understand the current process, systems, people and dependencies.",
        },
        {
          number: "02",
          title: "Define",
          description:
            "Identify inputs, outputs, rules and ownership at each stage.",
        },
        {
          number: "03",
          title: "Connect",
          description:
            "Integrate the systems required by the workflow.",
        },
        {
          number: "04",
          title: "Automate",
          description:
            "Move repeatable steps into controlled system workflows.",
        },
        {
          number: "05",
          title: "Handle exceptions",
          description:
            "Define what happens when information is missing or an operation fails.",
        },
        {
          number: "06",
          title: "Monitor",
          description:
            "Make workflow state, failures and pending work visible.",
        },
      ],
    },

    technicalStack: {
      eyebrow: "TECHNICAL STACK",
      title: "The infrastructure behind connected workflows",

      description:
        "Automation systems combine application logic, APIs, databases, events and business rules.",

      groups: [
        {
          title: "Application",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
          ],
        },
        {
          title: "Integration",
          items: [
            "REST APIs",
            "Webhooks",
            "OAuth",
            "API Authentication",
          ],
        },
        {
          title: "Data",
          items: [
            "SQL",
            "PostgreSQL",
            "MySQL",
            "Data Validation",
          ],
        },
        {
          title: "Automation",
          items: [
            "Event-driven Workflows",
            "Scheduled Jobs",
            "Queues",
            "Human-in-the-loop",
          ],
        },
      ],
    },

    architecture: {
      eyebrow: "WORKFLOW ARCHITECTURE",
      title: "Connect the right record to the right action",

      description:
        "A workflow should make its operating state understandable from input through completion.",

      nodes: [
        {
          id: "trigger",
          title: "Trigger",
          description: "A business event starts the workflow.",
        },
        {
          id: "validate",
          title: "Validation",
          description: "Check required information and permissions.",
        },
        {
          id: "process",
          title: "Process",
          description: "Apply defined business rules and transformations.",
        },
        {
          id: "integrate",
          title: "Integration",
          description: "Send or update information in the required system.",
        },
        {
          id: "state",
          title: "Workflow State",
          description: "Record success, pending work or failure.",
        },
        {
          id: "handoff",
          title: "Human Handoff",
          description: "Route exceptions or decisions to the responsible person.",
        },
      ],
    },

    useCases: {
      eyebrow: "APPLICATIONS",
      title: "Automation across everyday business processes",

      description:
        "The best automation opportunities are repeatable, measurable and clearly owned.",

      items: [
        {
          number: "01",
          title: "Lead Management",
          description:
            "Capture, qualify and route leads across sales systems.",
        },
        {
          number: "02",
          title: "Sales Operations",
          description:
            "Automate repetitive record updates, preparation and follow-up workflows.",
        },
        {
          number: "03",
          title: "Customer Operations",
          description:
            "Connect customer requests with the systems and teams responsible for resolving them.",
        },
        {
          number: "04",
          title: "Internal Operations",
          description:
            "Automate repeatable processes across teams and business systems.",
        },
        {
          number: "05",
          title: "AI Workflows",
          description:
            "Combine AI decisions with deterministic application and business rules.",
        },
      ],
    },

    deliverables: {
      eyebrow: "WHAT WE DELIVER",
      title: "Automation that remains understandable after launch",

      description:
        "A production workflow needs more than the happy path.",

      items: [
        {
          number: "01",
          title: "Process Mapping",
          description:
            "Document the actual process, systems and ownership.",
        },
        {
          number: "02",
          title: "Integration Architecture",
          description:
            "Define the systems, APIs and data movement involved.",
        },
        {
          number: "03",
          title: "Workflow Development",
          description:
            "Build the repeatable automation steps.",
        },
        {
          number: "04",
          title: "Validation & Controls",
          description:
            "Prevent invalid or unauthorised operations.",
        },
        {
          number: "05",
          title: "Exception Handling",
          description:
            "Make failed, incomplete or unusual operations visible.",
        },
        {
          number: "06",
          title: "Monitoring",
          description:
            "Track workflow state, failures and pending actions.",
        },
      ],
    },

    evaluation: {
      eyebrow: "EVALUATION",
      title: "Automation should be predictable when the workflow is not",

      description:
        "A useful automated process needs clear handling for both normal and exceptional conditions.",

      items: [
        {
          title: "Successful execution",
          description:
            "Does the workflow complete the intended process correctly?",
        },
        {
          title: "Data validation",
          description:
            "Does the system prevent incomplete or invalid information from moving forward?",
        },
        {
          title: "Duplicate prevention",
          description:
            "Can repeated events create unintended duplicate records or actions?",
        },
        {
          title: "Failure visibility",
          description:
            "Can teams see when an operation fails or remains incomplete?",
        },
        {
          title: "Ownership",
          description:
            "Is it clear who is responsible when human intervention is required?",
        },
      ],
    },

    relatedServices: {
      title: "Automate your business with Mentoroid",

      description:
        "Connect workflow engineering with AI automation, software development and integrations.",

      items: [
        {
          title: "AI Automation",
          href: "/services/ai-automation",
        },
        {
          title: "Web & Software Development",
          href: "/services/web-software-development",
        },
        {
          title: "AI Development",
          href: "/services/ai-development",
        },
        {
          title: "Custom Chatbots",
          href: "/services/custom-chatbots",
        },
      ],
    },

    faq: [
      {
        question: "What processes are good candidates for automation?",
        answer:
          "Repeatable processes with clear inputs, outputs, rules and ownership are usually the strongest starting points.",
      },
      {
        question: "Can you connect our existing business software?",
        answer:
          "Where appropriate APIs or integration mechanisms exist, systems can be connected through a defined integration architecture.",
      },
      {
        question: "How do you prevent duplicate operations?",
        answer:
          "The workflow should account for repeated events and define appropriate validation and duplicate-prevention behaviour.",
      },
      {
        question: "What happens when an automated workflow fails?",
        answer:
          "Failure should be visible and routed according to the process requirements, with appropriate human ownership for exceptions.",
      },
      {
        question: "Can AI be included in an automated workflow?",
        answer:
          "Yes. AI can be used for defined tasks such as classification, extraction or decision support while deterministic application controls remain around the workflow.",
      },
    ],

    finalCTA: {
      eyebrow: "AUTOMATE WITH Mentoroid",
      title: "Have a process that should work better?",
      description:
        "Describe the current workflow, systems involved and where repetitive work or manual handoffs are slowing the process.",
      label: "Discuss your automation use case",
      href: "/contact?topic=WORKFLOW-AUTOMATION",
    },
  },
};

/* -------------------------------------------------------------------------- */
/* HELPERS                                                                    */
/* -------------------------------------------------------------------------- */

export const expertiseList = Object.values(expertisePages);

export const getExpertiseBySlug = (
  slug: string
): ExpertisePage | undefined => {
  return expertisePages[slug];
};

export const getExpertiseSlugs = (): string[] => {
  return Object.keys(expertisePages);
};

export default expertisePages;
