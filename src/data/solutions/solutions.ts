// data/solutions/solutions.ts

export type SolutionFAQ = {
  question: string;
  answer: string;
};

export type SolutionJourneyPoint = {
  title: string;
  description: string;
};

export type SolutionJourneyStep = {
  number: string;
  title: string;
  description: string;
  points: SolutionJourneyPoint[];
  review?: string;
};

export type SolutionInformationItem = {
  number: string;
  title: string;
  description: string;
};

export type SolutionEvaluationItem = SolutionInformationItem;
export type SolutionImplementationItem = SolutionInformationItem;

export type SolutionUseCase = {
  number: string;
  title: string;
  description: string;
  points: string[];
  icon: string;
};

export type SolutionData = {
  slug: string;
  number: string;
  category: string;
  name: string;
  shortName: string;
  eyebrow: string;

  seo: {
    title: string;
    description: string;
  };

  hero: {
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };

  overview: {
    eyebrow: string;
    title: string;
    description: string;
  };

  workflowStart: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionInformationItem[];
  };

  useCases: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionUseCase[];
  };

  journey: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: SolutionJourneyStep[];
  };

  information: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionInformationItem[];
  };

  evaluation: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionEvaluationItem[];
  };

  implementation: {
    eyebrow: string;
    title: string;
    description: string;
    items: SolutionImplementationItem[];
  };

  faqs: SolutionFAQ[];

  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonText: string;
    href:string;
  };
};

export const solutions: SolutionData[] = [
  // =========================================================
  // 01 — CUSTOMER SUPPORT
  // =========================================================

  {
    slug: "customer-support",
    number: "01",
    category: "Customer & Sales",
    name: "24/7 AI Customer Support",
    shortName: "Customer Support",
    eyebrow: "Solutions / Customer & Sales",

    seo: {
      title: "Customer Support AI Solutions | Mentoroid",
      description:
        "Build AI customer support around approved answers, account context and clear human handoff with Mentoroid.",
    },

    hero: {
      title: "Give every customer a clearer path to resolution",
      description:
        "Build an AI support workflow around approved information, relevant context and clear human handoff. Keep routine questions moving while making exceptions visible to your team.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/customer-ai-support.webp",
      imageAlt:
        "AI customer support workflow displayed across digital interfaces",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Support should feel immediate without losing control.",
      description:
        "Mentoroid can help structure customer conversations around trusted information, defined access rules and clear escalation paths. The goal is not to automate every interaction, but to create a useful first response and a better handoff when a person is needed.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title:
        "Start with the questions your support team already answers repeatedly.",
      description:
        "The strongest first use cases are usually clear, recurring requests where the business already has an approved answer or process.",

      items: [
        {
          number: "01",
          title: "Product and service questions",
          description:
            "Help customers find approved information about products, services, features and common issues.",
        },
        {
          number: "02",
          title: "Policy and process questions",
          description:
            "Make recurring questions about policies, processes and service information easier to resolve.",
        },
        {
          number: "03",
          title: "Request classification",
          description:
            "Understand what the customer needs before deciding whether the request can be answered automatically.",
        },
      ],
    },

    useCases: {
      eyebrow: "03 / Where this solution creates value",
      title: "Support workflows that resolve routine questions without losing the human path.",
      description: "Identify the practical support journeys where AI can improve access to approved information, classify requests and make escalation clearer.",

      items: [
        {
          number: "01",
          title: "Product & Service Questions",
          description:
            "Help customers find approved information about products, services, features and common issues.",
          points: [
            "Product information",
            "Feature questions",
            "Common troubleshooting",
          ],
          icon: "Headphones",
        },
        {
          number: "02",
          title: "Policy & Process Questions",
          description:
            "Make recurring questions about policies, service processes and support information easier to resolve.",
          points: [
            "Policies and procedures",
            "Service processes",
            "Requirements and next steps",
          ],
          icon: "BookOpen",
        },
        {
          number: "03",
          title: "Request Classification",
          description:
            "Understand what the customer needs before deciding whether the request can be answered automatically.",
          points: [
            "Intent detection",
            "Priority identification",
            "Routing and escalation",
          ],
          icon: "GitBranch",
        },
        {
          number: "04",
          title: "Human Escalation",
          description:
            "Route sensitive, ambiguous or unsupported requests to the right support person with relevant context.",
          points: [
            "Sensitive requests",
            "Context preservation",
            "Clear human handoff",
          ],
          icon: "Users",
        },
      ],
    },

  journey: {
  eyebrow: "04 / From process to outcome",
  title: "From customer question to supported resolution.",
  intro:
    "The assistant should understand the request, use approved information and make the right next step clear — whether that means an answer or human support.",

  steps: [
    {
      number: "01",
      title: "Understand & Retrieve",
      description:
        "The assistant identifies what the customer needs, gathers the required context and retrieves relevant information from approved sources.",
      points: [
        {
          title: "Intent recognition",
          description: "Identify what the customer is asking and the context required to respond.",
        },
        {
          title: "Trusted retrieval",
          description: "Use relevant information from approved sources instead of relying on unsupported answers.",
        },
      ],
      review:
        "Use trusted information, respect access boundaries and avoid unsupported answers.",
    },
    {
      number: "02",
      title: "Resolve & Escalate",
      description:
        "The assistant provides a supported answer when possible, or routes the request to the right person with the relevant conversation context.",
      points: [
        {
          title: "Supported resolution",
          description: "Provide a useful answer when the request falls within the defined support scope.",
        },
        {
          title: "Contextual handoff",
          description: "Pass the relevant conversation context to a person when escalation is required.",
        },
      ],
      review:
        "Keep uncertainty and exceptions visible instead of forcing every request through automation.",
    },
  ],
},
    information: {
      eyebrow: "05 / The information the system needs",
      title: "Good answers depend on good sources.",
      description:
        "The assistant should work from information the business has selected, approved and agreed to maintain.",

      items: [
        {
          number: "01",
          title: "Product information",
          description:
            "Current product, service, feature and troubleshooting information.",
        },
        {
          number: "02",
          title: "Policies and procedures",
          description:
            "Approved support policies, processes and escalation guidance.",
        },
        {
          number: "03",
          title: "Customer context",
          description:
            "Relevant account or conversation context where the required permissions and integrations exist.",
        },
        {
          number: "04",
          title: "Escalation rules",
          description:
            "Clear boundaries defining which requests need a person.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "Measure whether the workflow actually helps.",
      description:
        "Response speed alone does not tell you whether an AI support workflow is useful. Evaluate the answer, the context and what happens when automation stops.",

      items: [
        {
          number: "01",
          title: "Answer quality",
          description:
            "Check whether supported questions receive accurate and useful answers.",
        },
        {
          number: "02",
          title: "Unsupported requests",
          description:
            "Measure how reliably the system recognizes when it cannot safely answer.",
        },
        {
          number: "03",
          title: "Handoff quality",
          description:
            "Review whether human agents receive enough context to continue the conversation.",
        },
        {
          number: "04",
          title: "Correction work",
          description:
            "Track recurring mistakes and identify where sources, prompts or workflow rules need improvement.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A support workflow built around your existing systems.",
      description:
        "The implementation can be scoped around the channels, information sources and operational requirements that already exist.",

      items: [
        {
          number: "01",
          title: "AI conversation layer",
          description:
            "A customer-facing assistant designed around the supported support journeys.",
        },
        {
          number: "02",
          title: "Knowledge and retrieval",
          description:
            "Retrieval from approved product, policy and support information.",
        },
        {
          number: "03",
          title: "System integrations",
          description:
            "Connections to approved CRM, ticketing, account or business systems where required.",
        },
        {
          number: "04",
          title: "Human handoff",
          description:
            "Defined escalation paths for sensitive, ambiguous or unsupported requests.",
        },
      ],
    },

    faqs: [
      {
        question: "Can the assistant answer every customer question?",
        answer:
          "No. A supported scope should be defined together with a clear route for questions that require a person, additional information or a different process.",
      },
      {
        question: "Can it check order details?",
        answer:
          "That depends on the commerce or account system, identity checks and available integration access. These requirements should be reviewed before implementation.",
      },
      {
        question: "What happens when our policies change?",
        answer:
          "The source owner and update process should be defined so the assistant uses approved current information.",
      },
      {
        question: "How should we measure success?",
        answer:
          "Evaluate answer quality, supported-scope resolution, handoff usefulness and correction work rather than relying only on response speed.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your support workflow",
      description:
        "Describe the customer task, systems involved and result you need. Start with a non-sensitive project overview.",
      buttonText: "Discuss your workflow",
      href: "/contact/?topic=SOLCUSTOMERSUPPORT"
    },
  },

  // =========================================================
  // 02 — LEAD QUALIFICATION
  // =========================================================

  {
    slug: "lead-qualification",
    number: "02",
    category: "Customer & Sales",
    name: "AI Lead Qualification",
    shortName: "Lead Qualification",
    eyebrow: "Solutions / Customer & Sales",

    seo: {
      title: "AI Lead Qualification Solutions | Mentoroid",
      description:
        "Automate lead capture, qualification and CRM routing with AI while keeping sales decisions visible and controlled.",
    },

    hero: {
      title:
        "Turn enquiries into organised sales work",
      description:
        "Connect enquiry capture, qualification rules and CRM routing around the process your sales team already uses.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/ai-lead-qualification.webp",
      imageAlt:
        "Sales lead qualification workflow and CRM interface",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Good qualification starts with clear rules.",
      description:
        "Mentoroid can help structure incoming enquiries, apply defined qualification rules and prepare useful context for sales teams while keeping uncertain cases available for review.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start where enquiries enter your sales process.",
      description:
        "The first opportunity is usually the repetitive work between enquiry capture and the point where a salesperson decides what happens next.",

      items: [
        {
          number: "01",
          title: "Enquiry capture",
          description:
            "Bring incoming enquiries from approved forms and channels into a consistent workflow.",
        },
        {
          number: "02",
          title: "Qualification",
          description:
            "Apply agreed criteria to organise enquiries without pretending an arbitrary score represents purchase intent.",
        },
        {
          number: "03",
          title: "CRM preparation",
          description:
            "Create useful summaries, preserve the original request and route records to the appropriate owner.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Turn incoming enquiries into organised, actionable work for your sales team.",
      description: "Identify the practical sales workflows where qualification, routing and follow-up can reduce repetitive work without hiding important sales decisions.",

      items: [
        {
          number: "01",
          title: "Lead Capture & Enrichment",
          description:
            "Collect incoming enquiries and enrich the information required to understand the opportunity.",
          points: [
            "Capture incoming enquiries",
            "Enrich customer context",
            "Prepare sales-ready records",
          ],
          icon: "UserRoundSearch",
        },
        {
          number: "02",
          title: "Qualification & Scoring",
          description:
            "Apply agreed qualification criteria to organise leads without hiding uncertainty behind an arbitrary score.",
          points: [
            "Apply agreed criteria",
            "Identify opportunity fit",
            "Keep decision context visible",
          ],
          icon: "ChartNoAxesCombined",
        },
        {
          number: "03",
          title: "Lead Routing",
          description:
            "Send qualified opportunities to the appropriate salesperson, team or CRM stage.",
          points: [
            "Route by team or owner",
            "Update the right CRM stage",
            "Preserve lead context",
          ],
          icon: "GitBranch",
        },
        {
          number: "04",
          title: "Follow-up Triggers",
          description:
            "Create reminders and next-step tasks when a lead reaches a defined condition.",
          points: [
            "Trigger reminders",
            "Create next-step tasks",
            "Respond to defined conditions",
          ],
          icon: "BellRing",
        },
      ],
    },
journey: {
  eyebrow: "04 / From process to outcome",
  title: "From incoming enquiry to organised sales action.",
  intro:
    "The workflow preserves the original enquiry while turning useful information into clear sales context and the right next action.",

  steps: [
    {
      number: "01",
      title: "Capture & Qualify",
      description:
        "The workflow captures the enquiry, checks available information and applies the agreed qualification criteria to understand the opportunity.",
      points: [
        {
          title: "Structured intake",
          description: "Capture the original enquiry and the information needed for the qualification process.",
        },
        {
          title: "Rule-based qualification",
          description: "Apply agreed criteria while keeping the reasoning and source information visible.",
        },
      ],
      review:
        "Keep the original enquiry visible and make qualification decisions traceable.",
    },
    {
      number: "02",
      title: "Route & Act",
      description:
        "The qualified enquiry is prepared with useful context and routed to the appropriate sales owner, stage or review queue.",
      points: [
        {
          title: "Clear ownership",
          description: "Send qualified work to the appropriate salesperson, stage or review queue.",
        },
        {
          title: "Action-ready context",
          description: "Give the sales owner the information needed to decide the next step.",
        },
      ],
      review:
        "Make ownership and the next sales action clear.",
    },
  ],
},

    information: {
      eyebrow: "05 / The information the system needs",
      title:
        "Qualification depends on the information your sales team actually uses.",
      description:
        "The system should apply agreed business rules to relevant information while preserving the original enquiry.",

      items: [
        {
          number: "01",
          title: "Lead information",
          description:
            "Contact and enquiry information collected through approved channels.",
        },
        {
          number: "02",
          title: "Qualification criteria",
          description:
            "The fields and business rules used by the sales team.",
        },
        {
          number: "03",
          title: "CRM context",
          description:
            "Relevant existing records, ownership and pipeline information.",
        },
        {
          number: "04",
          title: "Routing rules",
          description:
            "Rules defining who should receive the resulting sales task.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title:
        "The goal is better sales context, not an arbitrary AI score.",
      description:
        "Evaluate whether the workflow produces useful records and sends them to the right place.",

      items: [
        {
          number: "01",
          title: "Classification quality",
          description:
            "Check whether agreed qualification rules are applied consistently.",
        },
        {
          number: "02",
          title: "Duplicate handling",
          description:
            "Review repeated submissions and conflicting customer records.",
        },
        {
          number: "03",
          title: "Routing accuracy",
          description:
            "Measure whether enquiries reach the appropriate sales owner.",
        },
        {
          number: "04",
          title: "Sales usefulness",
          description:
            "Check whether the resulting context actually helps the salesperson decide what to do next.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A qualification workflow connected to your sales stack.",
      description:
        "The implementation can be scoped around your intake channels, CRM and existing qualification process.",

      items: [
        {
          number: "01",
          title: "Lead capture",
          description:
            "Connect approved forms, landing pages or communication channels.",
        },
        {
          number: "02",
          title: "AI qualification",
          description:
            "Apply defined rules and prepare useful lead context.",
        },
        {
          number: "03",
          title: "CRM integration",
          description:
            "Create or update records where the integration and permissions support it.",
        },
        {
          number: "04",
          title: "Sales routing",
          description:
            "Send qualified work to the appropriate owner or review queue.",
        },
      ],
    },

    faqs: [
      {
        question: "Can AI decide which leads will buy?",
        answer:
          "It can apply defined rules and prepare a classification for review. A purchase prediction requires suitable evidence and should not be implied by an arbitrary score.",
      },
      {
        question: "Can it send WhatsApp or email follow-ups?",
        answer:
          "That depends on approved messaging, channel rules, available integrations and consent requirements.",
      },
      {
        question: "How are duplicate leads handled?",
        answer:
          "The matching fields and merge or review policy should be defined and tested against repeated submissions and conflicting records.",
      },
      {
        question: "Can a salesperson still review every lead?",
        answer:
          "Yes. The workflow can prepare a recommendation while the responsible person decides how to proceed.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your lead workflow",
      description:
        "Bring your current intake channels, CRM fields, qualification rules and examples of suitable enquiries.",
      buttonText: "Discuss your workflow",
      href:"/contact/?topic=SOLLeadQUalification",
    },
  },

  // =========================================================
  // 03 — WHATSAPP AI
  // =========================================================

  {
    slug: "whatsapp-ai",
    number: "03",
    category: "Customer & Sales",
    name: "WhatsApp AI Assistant",
    shortName: "WhatsApp AI",
    eyebrow: "Solutions / Customer & Sales",

    seo: {
      title: "WhatsApp AI Assistant Solutions | Mentoroid",
      description:
        "Build WhatsApp AI assistants around approved information, conversation context and clearly defined business actions.",
    },

    hero: {
      title: "Turn WhatsApp conversations into a business workflow",
      description:
        "Build a WhatsApp AI assistant around approved information, conversation context and clearly defined actions.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/whatsapp-ai-assistant.webp",
      imageAlt: "WhatsApp AI assistant conversation interface",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Meet customers where conversations already happen.",
      description:
        "A WhatsApp assistant can answer recurring questions, collect information, qualify requests and route conversations while keeping sensitive or action-based tasks under defined controls.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the conversations your business already handles.",
      description:
        "The strongest first use cases are recurring questions, lead requests and support needs with clear escalation paths.",

      items: [
        {
          number: "01",
          title: "Conversational support",
          description:
            "Answer recurring questions using approved business information.",
        },
        {
          number: "02",
          title: "Lead capture",
          description:
            "Collect the information needed to understand and route an incoming enquiry.",
        },
        {
          number: "03",
          title: "Workflow routing",
          description:
            "Move conversations toward sales, support or internal review based on defined rules.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Make WhatsApp a practical channel for conversations, support and  actions.",
      description: "Identify the conversations and requests that can be handled consistently through WhatsApp while preserving clear boundaries for human review.",

      items: [
        {
          number: "01",
          title: "Customer Conversations",
          description:
            "Handle common customer questions and requests through a familiar conversational channel.",
          points: [
            "Answer common questions",
            "Understand customer intent",
            "Maintain conversation context",
          ],
          icon: "MessageCircle",
        },
        {
          number: "02",
          title: "Lead Capture",
          description:
            "Collect relevant customer information and turn conversations into structured enquiries.",
          points: [
            "Collect customer details",
            "Structure enquiries",
            "Create actionable leads",
          ],
          icon: "UserPlus",
        },
        {
          number: "03",
          title: "Order & Service Requests",
          description:
            "Connect supported requests to the systems and workflows required to move them forward.",
          points: [
            "Capture requests",
            "Connect business systems",
            "Move supported requests forward",
          ],
          icon: "ClipboardList",
        },
        {
          number: "04",
          title: "Human Handoff",
          description:
            "Escalate conversations that require a person while preserving the relevant conversation context.",
          points: [
            "Escalate when needed",
            "Preserve conversation context",
            "Keep ownership clear",
          ],
          icon: "Users",
        },
      ],
    },

  journey: {
  eyebrow: "04 / From process to outcome",
  title: "From WhatsApp conversation to useful business action.",
  intro:
    "The assistant handles the conversation while the business keeps control over what it can say, collect and do.",

  steps: [
    {
      number: "01",
      title: "Understand & Respond",
      description:
        "The assistant understands the customer's intent, gathers missing information and responds using approved business knowledge and conversation context.",
      points: [
        {
          title: "Conversation context",
          description: "Use the current conversation and relevant customer information to understand the request.",
        },
        {
          title: "Grounded response",
          description: "Respond from approved business knowledge and keep unsupported answers out of the workflow.",
        },
      ],
      review:
        "Keep responses grounded in approved information and defined conversation boundaries.",
    },
    {
      number: "02",
      title: "Act & Escalate",
      description:
        "Supported requests move into the relevant business workflow, while sensitive, ambiguous or unsupported conversations are handed to a person with context preserved.",
      points: [
        {
          title: "Workflow action",
          description: "Move supported requests into the relevant business process or system.",
        },
        {
          title: "Human ownership",
          description: "Escalate sensitive or unsupported requests while preserving the useful conversation context.",
        },
      ],
      review:
        "Make the transition between AI and human ownership clear.",
    },
  ],
},
    information: {
      eyebrow: "05 / The information the system needs",
      title: "The information the assistant needs to act usefully.",
      description:
        "The workflow depends on approved information, conversation context and clear permissions.",

      items: [
        {
          number: "01",
          title: "Business knowledge",
          description:
            "Current product, service, policy and support information.",
        },
        {
          number: "02",
          title: "Conversation context",
          description:
            "Relevant prior messages and information needed for the current request.",
        },
        {
          number: "03",
          title: "Lead or customer details",
          description:
            "Only the information required for the defined workflow.",
        },
        {
          number: "04",
          title: "Action rules",
          description:
            "Clear boundaries defining what the assistant may do and when a person must take over.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "Evaluate conversation quality and handoff together.",
      description:
        "A useful WhatsApp assistant should be measured on supported answers, routing and the quality of human escalation.",

      items: [
        {
          number: "01",
          title: "Answer quality",
          description:
            "Check whether supported questions receive accurate and useful responses.",
        },
        {
          number: "02",
          title: "Intent handling",
          description:
            "Review whether common requests are identified consistently.",
        },
        {
          number: "03",
          title: "Handoff quality",
          description:
            "Check whether people receive useful conversation context when they take over.",
        },
        {
          number: "04",
          title: "Unsupported requests",
          description:
            "Measure whether the assistant avoids pretending it can complete unsupported tasks.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A WhatsApp workflow connected to your business systems.",
      description:
        "The implementation can combine conversational AI, approved knowledge and selected business integrations.",

      items: [
        {
          number: "01",
          title: "WhatsApp conversation layer",
          description:
            "A customer-facing assistant designed around approved conversation journeys.",
        },
        {
          number: "02",
          title: "Knowledge and retrieval",
          description:
            "Use approved business information to support responses.",
        },
        {
          number: "03",
          title: "Business integrations",
          description:
            "Connect selected CRM, support or operational systems where required.",
        },
        {
          number: "04",
          title: "Human escalation",
          description:
            "Route sensitive, ambiguous or unsupported requests to a person.",
        },
      ],
    },

    faqs: [
      {
        question: "Can WhatsApp AI handle customer support?",
        answer:
          "Yes, for a defined set of supported requests. Unsupported, sensitive or account-specific cases should have a clear human route.",
      },
      {
        question: "Can it qualify leads?",
        answer:
          "Yes. It can collect defined information and prepare a qualification workflow around agreed business rules.",
      },
      {
        question: "Can it update customer records?",
        answer:
          "Only when the required integration, identity checks, permissions and approval rules have been explicitly defined.",
      },
      {
        question: "Can a human take over the conversation?",
        answer:
          "Yes. Human handoff can be designed as part of the workflow rather than treated as an exception after implementation.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Build a better WhatsApp workflow",
      description:
        "Describe the conversation, systems involved and result you need from your WhatsApp assistant.",
      buttonText: "Discuss your workflow",
       href:"/contact/?topic=SOLWHATSAPPAI",
    },
  },

  // =========================================================
  // 04 — SALES AUTOMATION
  // =========================================================

  {
    slug: "sales-automation",
    number: "04",
    category: "Customer & Sales",
    name: "Sales Automation",
    shortName: "Sales Automation",
    eyebrow: "Solutions / Customer & Sales",

    seo: {
      title: "Sales Automation Solutions | Mentoroid",
      description:
        "Automate repetitive sales tasks, CRM updates, routing and follow-up preparation with practical AI-powered workflows.",
    },

    hero: {
      title: "Give sales teams a clearer path to follow-up",
      description:
        "Connect repetitive sales tasks, CRM updates, qualification and follow-up preparation around the process your team already uses.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/sales-automation.webp",
      imageAlt:
        "Sales automation workflow connecting enquiries and CRM systems",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Automate the routine. Keep selling human.",
      description:
        "Sales automation should remove repetitive administration without hiding important decisions. Mentoroid can connect intake, qualification, CRM updates and follow-up preparation around defined rules.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the repetitive work between enquiry and action.",
      description:
        "The biggest opportunity is often the administrative work that surrounds selling rather than the human decision itself.",

      items: [
        {
          number: "01",
          title: "Lead routing",
          description:
            "Direct relevant enquiries to the appropriate sales owner or workflow.",
        },
        {
          number: "02",
          title: "CRM administration",
          description:
            "Reduce repetitive record creation and updates around defined fields.",
        },
        {
          number: "03",
          title: "Follow-up preparation",
          description:
            "Prepare useful context and approved follow-up material without removing sales review.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Reduce repetitive sales administration so teams can spend more time selling.",
      description: "Identify the sales operations that can be connected through triggers, CRM updates, reminders and notifications while keeping ownership clear.",

      items: [
        {
          number: "01",
          title: "Follow-ups & Outreach",
          description:
            "Trigger relevant follow-ups and reminders based on defined sales events and customer context.",
          points: [
            "Trigger follow-ups",
            "Coordinate outreach",
            "Use customer context",
          ],
          icon: "Send",
        },
        {
          number: "02",
          title: "CRM Updates",
          description:
            "Reduce repetitive data entry by keeping approved customer and opportunity information organised.",
          points: [
            "Reduce manual entry",
            "Keep records organised",
            "Synchronise approved information",
          ],
          icon: "Database",
        },
        {
          number: "03",
          title: "Pipeline Coordination",
          description:
            "Move tasks, notifications and ownership through defined sales stages.",
          points: [
            "Move work through stages",
            "Assign ownership",
            "Coordinate next actions",
          ],
          icon: "Workflow",
        },
        {
          number: "04",
          title: "Sales Notifications",
          description:
            "Surface important changes, responses and next actions so sales teams can respond at the right time.",
          points: [
            "Surface important changes",
            "Notify the right team",
            "Highlight next actions",
          ],
          icon: "BellRing",
        },
      ],
    },

   journey: {
  eyebrow: "04 / From process to outcome",
  title: "From incoming activity to prepared sales action.",
  intro:
    "The objective is to reduce repetitive administration while keeping ownership, context and decision points visible.",

  steps: [
    {
      number: "01",
      title: "Capture & Organise",
      description:
        "Sales activity enters the workflow, where records, fields and agreed routing rules are checked and organised.",
      points: [
        {
          title: "Reliable intake",
          description: "Bring sales activity into a consistent workflow with the required fields and context.",
        },
        {
          title: "Structured records",
          description: "Organise information so ownership, stages and next actions remain clear.",
        },
      ],
      review:
        "Keep customer and opportunity information structured and reliable.",
    },
    {
      number: "02",
      title: "Prepare & Assign",
      description:
        "Relevant context, summaries or approved follow-up material are prepared and the next task is assigned to the responsible salesperson.",
      points: [
        {
          title: "Action preparation",
          description: "Prepare useful summaries, context or approved follow-up material for the sales team.",
        },
        {
          title: "Responsible ownership",
          description: "Assign the next task to the salesperson responsible for the opportunity.",
        },
      ],
      review:
        "Let automation prepare the work while the salesperson owns the decision.",
    },
  ],
},
    information: {
      eyebrow: "05 / The information the system needs",
      title: "Sales automation needs the context your team already works with.",
      description:
        "The workflow should connect relevant lead, CRM and communication information without over-collecting data.",

      items: [
        {
          number: "01",
          title: "Lead context",
          description:
            "The original enquiry and relevant information collected during intake.",
        },
        {
          number: "02",
          title: "CRM records",
          description:
            "Existing customer, opportunity and ownership information.",
        },
        {
          number: "03",
          title: "Sales rules",
          description:
            "Defined routing, follow-up and qualification rules.",
        },
        {
          number: "04",
          title: "Communication context",
          description:
            "Relevant approved conversation or interaction history.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "The best automation gives salespeople better context.",
      description:
        "Measure whether repetitive work is reduced without damaging record quality or sales ownership.",

      items: [
        {
          number: "01",
          title: "Routing accuracy",
          description:
            "Check whether tasks consistently reach the correct owner.",
        },
        {
          number: "02",
          title: "Record quality",
          description:
            "Review duplicates, missing fields and incorrect updates.",
        },
        {
          number: "03",
          title: "Follow-up completion",
          description:
            "Measure whether prepared or triggered work actually reaches the next stage.",
        },
        {
          number: "04",
          title: "Human action time",
          description:
            "Review whether salespeople can act on useful context sooner.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A sales workflow connected to your existing stack.",
      description:
        "The implementation can combine CRM automation, AI preparation and approved communication workflows.",

      items: [
        {
          number: "01",
          title: "CRM automation",
          description:
            "Create and update approved records around defined rules.",
        },
        {
          number: "02",
          title: "Lead routing",
          description:
            "Route enquiries and sales tasks to the appropriate owner.",
        },
        {
          number: "03",
          title: "AI-assisted preparation",
          description:
            "Prepare summaries, context and approved follow-up drafts.",
        },
        {
          number: "04",
          title: "Workflow monitoring",
          description:
            "Make failures, delays and exceptions visible to the team.",
        },
      ],
    },

    faqs: [
      {
        question: "Can sales automation replace our sales team?",
        answer:
          "The strongest use cases usually focus on repetitive administration, routing and preparation while keeping important sales decisions with people.",
      },
      {
        question: "Can it update our CRM automatically?",
        answer:
          "Yes, where the CRM integration and field-level permissions support it.",
      },
      {
        question: "Can it automatically follow up with prospects?",
        answer:
          "It can prepare or send approved follow-ups when channel, messaging and consent requirements have been defined.",
      },
      {
        question: "How do we measure the impact?",
        answer:
          "Review operational measures such as follow-up completion, duplicate handling, routing accuracy and time to human action.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your sales workflow",
      description:
        "Show us where your team spends time on repetitive sales work and what you want the workflow to produce.",
      buttonText: "Discuss your workflow",
        href:"/contact/?topic=SOLSALESAUTOMATION",
    },
  },

  // =========================================================
  // 05 — BUSINESS AUTOMATION
  // =========================================================

  {
    slug: "business-automation",
    number: "05",
    category: "Operations & Intelligence",
    name: "Business Process Automation",
    shortName: "Business Automation",
    eyebrow: "Solutions / Operations & Intelligence",

    seo: {
      title: "Business Process Automation Solutions | Mentoroid",
      description:
        "Connect repetitive business processes, systems and people with practical automation and clearly defined review points.",
    },

    hero: {
      title: "Turn repetitive processes into connected workflows",
      description:
        "Connect the systems, people and repetitive tasks behind everyday operations with practical automation and clearly defined review points.",
      primaryCta: "Discuss your process",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/business-process-automation.webp",
      imageAlt:
        "Business process automation workflow connecting multiple systems",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Automation works best when the workflow is understood first.",
      description:
        "Mentoroid can map repetitive processes across forms, spreadsheets, software, APIs and communication tools before deciding where AI or automation adds value.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the repetitive process that slows the team down.",
      description:
        "Good automation candidates usually contain repetitive steps, predictable inputs and defined outputs. The first step is understanding how the process works today.",

      items: [
        {
          number: "01",
          title: "Workflow mapping",
          description:
            "Understand the current process, people involved, systems used and approval points.",
        },
        {
          number: "02",
          title: "System integration",
          description:
            "Connect APIs, forms, databases and business software where appropriate.",
        },
        {
          number: "03",
          title: "Task automation",
          description:
            "Reduce repetitive administrative work using rules, AI or software automation.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Automate the work that keeps your business moving.",
      description: "Identify the operational workflows where connected systems, business rules and automation can reduce repetitive coordination without removing necessary human control.",

      items: [
        {
          number: "01",
          title: "Document & Data Processing",
          description:
            "Extract information from documents, validate records and move structured data into the right business systems.",
          points: [
            "Extract structured information",
            "Validate records",
            "Move data into business systems",
          ],
          icon: "FileSearch",
        },
        {
          number: "02",
          title: "Approval Workflows",
          description:
            "Connect requests, approvals, notifications and task assignments into one consistent workflow.",
          points: [
            "Route requests",
            "Manage approvals",
            "Notify responsible teams",
          ],
          icon: "ShieldCheck",
        },
        {
          number: "03",
          title: "CRM & System Automation",
          description:
            "Synchronize information across CRM platforms, spreadsheets, databases and business applications without repetitive manual updates.",
          points: [
            "Connect applications",
            "Synchronise records",
            "Reduce repetitive updates",
          ],
          icon: "Workflow",
        },
        {
          number: "04",
          title: "Reporting & Notifications",
          description:
            "Generate operational reports, trigger relevant notifications and keep teams informed when important workflow events occur.",
          points: [
            "Generate operational reports",
            "Trigger notifications",
            "Surface important events",
          ],
          icon: "ChartNoAxesCombined",
        },
      ],
    },
journey: {
  eyebrow: "04 / From process to outcome",
  title: "From manual process to connected workflow.",
  intro:
    "A useful automation layer should connect the systems people already depend on while keeping important decisions and exceptions visible.",

  steps: [
    {
      number: "01",
      title: "Map & Connect",
      description:
        "Understand the repetitive process, identify the people and systems involved, and connect the required inputs, tools and business rules.",
      points: [
        {
          title: "Process mapping",
          description: "Understand the real workflow, dependencies, people and systems before automating it.",
        },
        {
          title: "System connection",
          description: "Connect the inputs, tools and business rules required for the defined process.",
        },
      ],
      review:
        "Start with the real workflow before deciding what should be automated.",
    },
    {
      number: "02",
      title: "Automate & Review",
      description:
        "Automate predictable work within the defined scope and route unusual, failed or important cases to the responsible person.",
      points: [
        {
          title: "Predictable automation",
          description: "Automate repeatable work within a clearly defined scope and expected path.",
        },
        {
          title: "Exception handling",
          description: "Route unusual, failed or important cases to the responsible person for review.",
        },
      ],
      review:
        "Automation should reduce effort without removing operational control.",
    },
  ],
},
    information: {
      eyebrow: "05 / The information the system needs",
      title: "The information and systems behind the process.",
      description:
        "Automation should connect only the data and systems required to complete the defined workflow.",

      items: [
        {
          number: "01",
          title: "Process inputs",
          description:
            "Identify forms, documents, messages or system events that start the workflow.",
        },
        {
          number: "02",
          title: "Business rules",
          description:
            "Define conditions, approvals and decisions that shape the process.",
        },
        {
          number: "03",
          title: "System context",
          description:
            "Connect the relevant databases, APIs or business software.",
        },
        {
          number: "04",
          title: "Exception conditions",
          description:
            "Define what should happen when information is missing or a process falls outside the expected path.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "Measure the workflow, not just the automation.",
      description:
        "Evaluate whether the process is faster, clearer and more reliable without hiding exceptions.",

      items: [
        {
          number: "01",
          title: "Completion time",
          description:
            "Review how long the automated process takes compared with the current workflow.",
        },
        {
          number: "02",
          title: "Failure rate",
          description:
            "Track failed, rejected or incomplete workflow runs.",
        },
        {
          number: "03",
          title: "Exception handling",
          description:
            "Check whether unusual cases reach the right person.",
        },
        {
          number: "04",
          title: "Operational effort",
          description:
            "Measure the manual work removed without reducing control.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "Build an automation layer around the systems your business already uses.",
      description:
        "The implementation can combine workflow orchestration, system integrations, intelligent processing and operational monitoring around a defined business process.",

      items: [
        {
          number: "01",
          title: "Workflow orchestration",
          description:
            "Coordinate tasks, conditions, approvals and notifications across defined business processes.",
        },
        {
          number: "02",
          title: "API & System Integrations",
          description:
            "Connect CRM platforms, databases, spreadsheets and existing business applications.",
        },
        {
          number: "03",
          title: "Intelligent Processing",
          description:
            "Use AI for document understanding, information extraction, classification and contextual tasks where it adds value.",
        },
        {
          number: "04",
          title: "Monitoring & Exception Handling",
          description:
            "Track workflow execution, surface failures and route exceptions to the right people.",
        },
      ],
    },

    faqs: [
      {
        question: "What business processes can be automated?",
        answer:
          "Good candidates usually contain repetitive steps, predictable inputs and defined outputs. The current process should be assessed before deciding what to automate.",
      },
      {
        question: "Do we need AI for business automation?",
        answer:
          "Not always. Rules and traditional software automation can be the better solution for deterministic tasks.",
      },
      {
        question: "Can automation connect multiple systems?",
        answer:
          "Yes, where APIs, permissions and system capabilities allow the required integration.",
      },
      {
        question: "What happens when something goes wrong?",
        answer:
          "The workflow should have defined retry, rejection or human-review states rather than silently continuing.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Bring us your repetitive workflow",
      description:
        "Describe the process, systems involved and result you want to produce with less manual effort.",
      buttonText: "Discuss your process",
      href:"/contact/?topic=SOLBUSINESSAUTOMATION",
    },
  },

  // =========================================================
  // 06 — KNOWLEDGE ASSISTANT
  // =========================================================

  {
    slug: "knowledge-assistant",
    number: "06",
    category: "Operations & Intelligence",
    name: "AI Knowledge Assistant",
    shortName: "Knowledge Assistant",
    eyebrow: "Solutions / Operations & Intelligence",

    seo: {
      title: "AI Knowledge Assistant Solutions | Mentoroid",
      description:
        "Build permission-aware AI knowledge assistants around approved company sources, retrieval and internal workflows.",
    },

    hero: {
      title: "Help your team find the information they need",
      description:
        "Build a knowledge assistant around selected company sources, user permissions and visible supporting information.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/ai-knowledge-assistant.webp",
      imageAlt:
        "AI knowledge assistant retrieving information from company sources",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "Useful knowledge starts with trustworthy sources.",
      description:
        "Mentoroid can scope an internal knowledge assistant around selected information, clear ownership and access rules so people can find relevant material without turning every company document into an unrestricted knowledge base.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the information people repeatedly search for.",
      description:
        "The strongest first use cases are usually areas where employees already spend time searching documents, policies or internal systems.",

      items: [
        {
          number: "01",
          title: "Internal policies",
          description:
            "Help teams find approved policies, procedures and operational guidance.",
        },
        {
          number: "02",
          title: "Product and project knowledge",
          description:
            "Bring relevant internal documentation into a searchable conversational experience.",
        },
        {
          number: "03",
          title: "Operational questions",
          description:
            "Help employees locate information they need to complete recurring tasks.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Make trusted internal knowledge easier to find, understand and use.",
      description: "Identify the knowledge workflows where retrieval, contextual answers and structured access can reduce time spent searching across internal sources.",

      items: [
        {
          number: "01",
          title: "Internal Knowledge Search",
          description:
            "Help teams find relevant information across approved documents, policies and internal sources.",
          points: [
            "Find approved information",
            "Search across sources",
            "Reduce time spent looking",
          ],
          icon: "Search",
        },
        {
          number: "02",
          title: "Policy & Process Guidance",
          description:
            "Make internal procedures easier to understand and apply in day-to-day work.",
          points: [
            "Explain internal procedures",
            "Support day-to-day decisions",
            "Keep guidance consistent",
          ],
          icon: "BookOpen",
        },
        {
          number: "03",
          title: "Document Q&A",
          description:
            "Let users ask questions against approved knowledge sources and receive context-aware answers.",
          points: [
            "Ask questions against documents",
            "Retrieve relevant context",
            "Return source-aware answers",
          ],
          icon: "FileSearch",
        },
        {
          number: "04",
          title: "Team Knowledge Access",
          description:
            "Create a consistent access point for information while respecting source ownership and permissions.",
          points: [
            "Create a shared access point",
            "Respect permissions",
            "Keep knowledge organised",
          ],
          icon: "Users",
        },
      ],
    },

   journey: {
  eyebrow: "04 / From process to outcome",
  title: "From employee question to source-backed answer.",
  intro:
    "The assistant should help people find useful information while keeping sources, permissions and limitations visible.",

  steps: [
    {
      number: "01",
      title: "Ask & Retrieve",
      description:
        "An authenticated user asks a question and the system searches permitted, relevant knowledge sources for supporting information.",
      points: [
        {
          title: "Permission-aware retrieval",
          description: "Search only the knowledge sources the authenticated user is allowed to access.",
        },
        {
          title: "Relevant context",
          description: "Retrieve supporting information that is actually relevant to the user's question.",
        },
      ],
      review:
        "Respect user permissions and retrieve only information the user is allowed to access.",
    },
    {
      number: "02",
      title: "Answer & Guide",
      description:
        "The assistant provides a source-supported answer or clearly identifies when the available knowledge is insufficient and directs the user toward the right next step.",
      points: [
        {
          title: "Source-backed answer",
          description: "Provide an answer supported by the available knowledge rather than filling gaps with assumptions.",
        },
        {
          title: "Clear next step",
          description: "Identify when knowledge is insufficient and guide the user toward the appropriate next action.",
        },
      ],
      review:
        "Do not turn missing knowledge into a confident answer.",
    },
  ],
},

    information: {
      eyebrow: "05 / The information the system needs",
      title: "The knowledge layer needs clear boundaries.",
      description:
        "A useful internal assistant depends as much on source governance as it does on retrieval technology.",

      items: [
        {
          number: "01",
          title: "Authoritative sources",
          description:
            "Identify which documents, databases or systems should be treated as trusted.",
        },
        {
          number: "02",
          title: "User permissions",
          description:
            "Define which users or teams can retrieve which information.",
        },
        {
          number: "03",
          title: "Source ownership",
          description:
            "Assign responsibility for updating and maintaining each knowledge collection.",
        },
        {
          number: "04",
          title: "Update behaviour",
          description:
            "Define what happens when information is changed, replaced or removed.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "A useful answer is one the team can trust.",
      description:
        "Evaluation should cover retrieval quality, answer quality, permissions and missing information.",

      items: [
        {
          number: "01",
          title: "Retrieval relevance",
          description:
            "Check whether the right sources are being retrieved for representative questions.",
        },
        {
          number: "02",
          title: "Answer grounding",
          description:
            "Review whether answers remain supported by available information.",
        },
        {
          number: "03",
          title: "Permission boundaries",
          description:
            "Test whether restricted information remains inaccessible to unauthorized users.",
        },
        {
          number: "04",
          title: "Knowledge gaps",
          description:
            "Identify questions the current knowledge base cannot answer reliably.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A permission-aware knowledge experience.",
      description:
        "The implementation can combine retrieval, access control and a focused internal interface.",

      items: [
        {
          number: "01",
          title: "Knowledge ingestion",
          description:
            "Connect approved documents, structured information or selected internal sources.",
        },
        {
          number: "02",
          title: "RAG and retrieval",
          description:
            "Retrieve relevant information before generating an answer where appropriate.",
        },
        {
          number: "03",
          title: "Access control",
          description:
            "Respect user roles and source-level information boundaries.",
        },
        {
          number: "04",
          title: "Source-aware interface",
          description:
            "Present answers with useful supporting information and clear limitations.",
        },
      ],
    },

    faqs: [
      {
        question: "Can we connect all our company documents?",
        answer:
          "Start with a source inventory and permissions review. Connecting everything immediately can introduce outdated, conflicting or restricted material.",
      },
      {
        question: "Will answers include references?",
        answer:
          "Source visibility can be included in the application design where the source supports it.",
      },
      {
        question: "What happens when a document is removed?",
        answer:
          "Removal and refresh behaviour should be explicitly defined and tested so revoked information is no longer relied upon.",
      },
      {
        question: "Do we need RAG?",
        answer:
          "RAG is one possible approach when current private sources matter. The right design depends on the task, source volume, access model and update requirements.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your knowledge workflow",
      description:
        "Tell us what information your team needs to find, who should access it and where that information currently lives.",
      buttonText: "Discuss your workflow",
      href:"/contact/?topic=SOLKNOWLEDGEASSISTANT",
    },
  },

  // =========================================================
  // 07 — RECOMMENDATION SYSTEMS
  // =========================================================

  {
    slug: "recommendation-systems",
    number: "07",
    category: "Operations & Intelligence",
    name: "AI Recommendation Systems",
    shortName: "Recommendation Systems",
    eyebrow: "Solutions / Operations & Intelligence",

    seo: {
      title: "AI Recommendation Systems | Mentoroid",
      description:
        "Build AI recommendation systems around product, content and behavioural signals with business rules and evaluation.",
    },

    hero: {
      title:
        "Turn product signals into useful recommendations",
      description:
        "Build recommendation workflows around the information available to your business, the experience you want to improve and the evaluation criteria that matter.",
      primaryCta: "Discuss your workflow",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/ai-recommendation-systems.webp",
      imageAlt:
        "AI recommendation system displaying personalized product suggestions",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "A recommendation is only useful when it fits the decision.",
      description:
        "Mentoroid can scope recommendation systems around available product, content or behavioural information while considering relevance, business rules, cold-start cases and evaluation.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the decision you want to improve.",
      description:
        "A recommendation system should begin with the actual user decision rather than the model.",

      items: [
        {
          number: "01",
          title: "Product discovery",
          description:
            "Help users discover relevant products based on available signals.",
        },
        {
          number: "02",
          title: "Content discovery",
          description:
            "Recommend content that fits user context, behaviour or interests.",
        },
        {
          number: "03",
          title: "Next-best action",
          description:
            "Surface useful actions or choices based on the available business context.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Turn product and user signals into more relevant recommendations.",
      description: "Identify the moments where relevance and personalization can help users discover useful products, content, services or next actions.",

      items: [
        {
          number: "01",
          title: "Product Recommendations",
          description:
            "Recommend relevant products or services using available behavioural, contextual and business signals.",
          points: [
            "Use behavioural signals",
            "Rank relevant products",
            "Support discovery",
          ],
          icon: "Cpu",
        },
        {
          number: "02",
          title: "Content Recommendations",
          description:
            "Surface useful content based on user interests, context and available interaction signals.",
          points: [
            "Understand interests",
            "Surface useful content",
            "Adapt to context",
          ],
          icon: "BookOpen",
        },
        {
          number: "03",
          title: "Personalized Experiences",
          description:
            "Adapt product or service experiences around relevant user and business signals.",
          points: [
            "Adapt experiences",
            "Use relevant signals",
            "Improve contextual relevance",
          ],
          icon: "SlidersHorizontal",
        },
        {
          number: "04",
          title: "Next-Best Actions",
          description:
            "Support contextual choices by ranking useful actions, offers or options for a given situation.",
          points: [
            "Rank useful actions",
            "Support contextual choices",
            "Align recommendations with goals",
          ],
          icon: "Target",
        },
      ],
    },

  journey: {
  eyebrow: "04 / From process to outcome",
  title: "From available signals to relevant recommendations.",
  intro:
    "The recommendation layer should connect meaningful information with the actual decision the user is trying to make.",

  steps: [
    {
      number: "01",
      title: "Understand & Prepare",
      description:
        "Collect relevant product, content, behavioural and contextual signals and prepare the information required for recommendation logic.",
      points: [
        {
          title: "Signal preparation",
          description: "Prepare relevant product, content, behavioural and contextual information for recommendation logic.",
        },
        {
          title: "Data quality",
          description: "Account for freshness, sparse information and cold-start conditions before generating recommendations.",
        },
      ],
      review:
        "Consider data quality, freshness, sparse information and cold-start conditions.",
    },
    {
      number: "02",
      title: "Recommend & Evaluate",
      description:
        "Generate relevant recommendations, apply required business constraints and evaluate whether the results actually support the intended user decision.",
      points: [
        {
          title: "Relevant ranking",
          description: "Generate and rank recommendations that fit the intended user decision.",
        },
        {
          title: "Business evaluation",
          description: "Check recommendations against real product requirements and business constraints.",
        },
      ],
      review:
        "Measure recommendations against the real product experience, not model quality alone.",
    },
  ],
},
    information: {
      eyebrow: "05 / The information the system needs",
      title: "Recommendations depend on meaningful signals.",
      description:
        "The right inputs depend on the decision, product and available evidence.",

      items: [
        {
          number: "01",
          title: "Product or content data",
          description:
            "Information describing the items that can be recommended.",
        },
        {
          number: "02",
          title: "Behavioural signals",
          description:
            "Relevant interaction, browsing or engagement information where appropriate.",
        },
        {
          number: "03",
          title: "Context",
          description:
            "Current user, session or business context that affects relevance.",
        },
        {
          number: "04",
          title: "Business constraints",
          description:
            "Availability, eligibility, commercial or operational rules.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title:
        "A recommendation system should be evaluated against the actual task.",
      description:
        "Model quality alone is not enough. The recommendation needs to make sense within the product experience.",

      items: [
        {
          number: "01",
          title: "Relevance",
          description:
            "Check whether recommendations make sense for the current user or context.",
        },
        {
          number: "02",
          title: "Coverage",
          description:
            "Review whether the system can recommend across the expected range of users and items.",
        },
        {
          number: "03",
          title: "Cold-start behaviour",
          description:
            "Evaluate what happens when limited information is available.",
        },
        {
          number: "04",
          title: "Business fit",
          description:
            "Check whether recommendations respect required business constraints.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A recommendation layer designed around the product experience.",
      description:
        "The implementation can combine data preparation, recommendation logic and application integration.",

      items: [
        {
          number: "01",
          title: "Data pipeline",
          description:
            "Prepare the signals required by the recommendation workflow.",
        },
        {
          number: "02",
          title: "Recommendation engine",
          description:
            "Implement an appropriate model, retrieval method or hybrid approach.",
        },
        {
          number: "03",
          title: "Business filtering",
          description:
            "Apply availability, eligibility and operational rules.",
        },
        {
          number: "04",
          title: "Product integration",
          description:
            "Expose recommendations through the relevant user experience.",
        },
      ],
    },

    faqs: [
      {
        question: "What can an AI recommendation system recommend?",
        answer:
          "Depending on the application, it can recommend products, content, services, actions or other relevant choices.",
      },
      {
        question: "Do we need a lot of user data?",
        answer:
          "Not necessarily, but the available signals affect the approach. Cold-start and sparse-data cases should be considered during scoping.",
      },
      {
        question: "Can business rules be combined with AI?",
        answer:
          "Yes. Model outputs can be filtered or combined with explicit business rules where required.",
      },
      {
        question: "How do we measure recommendation quality?",
        answer:
          "Define task-specific evaluation criteria and review both normal recommendations and difficult edge cases.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your recommendation workflow",
      description:
        "Tell us what you want to recommend, what information you already have and what a useful result looks like.",
      buttonText: "Discuss your workflow",
        href:"/contact/?topic=SOLKNOWLEDGEASSISTANT",
    },
  },

  // =========================================================
  // 08 — CUSTOM AI PLATFORMS
  // =========================================================

  {
    slug: "custom-platforms",
    number: "08",
    category: "Operations & Intelligence",
    name: "Custom AI Platforms",
    shortName: "Custom AI Platforms",
    eyebrow: "Solutions / Operations & Intelligence",

    seo: {
      title: "Custom AI Platform Development | Mentoroid",
      description:
        "Build custom AI platforms combining product interfaces, AI systems, business workflows, data and integrations.",
    },

    hero: {
      title:
        "Bring AI, software and workflows together",
      description:
        "Build a focused AI platform around the users, information, workflows and integrations that make the product useful in the real world.",
      primaryCta: "Discuss your platform",
      secondaryCta: "Explore the workflow",
      image: "/assets/solutions/hero/custom-ai-platform.webp",
      imageAlt:
        "Custom AI platform interface combining AI workflows and business systems",
    },

    overview: {
      eyebrow: "01 / The opportunity",
      title: "A custom AI platform starts with one useful journey.",
      description:
        "Mentoroid can scope the product experience, AI components, backend systems, integrations and operational controls around a defined business problem rather than assembling technology without a clear workflow.",
    },

    workflowStart: {
      eyebrow: "02 / Where the workflow starts",
      title: "Start with the users, workflow and result.",
      description:
        "A platform becomes useful when its AI capabilities are connected to a real business journey.",

      items: [
        {
          number: "01",
          title: "Define the user",
          description:
            "Identify who will use the platform and what they need to accomplish.",
        },
        {
          number: "02",
          title: "Define the workflow",
          description:
            "Map the information, decisions and actions involved in the core journey.",
        },
        {
          number: "03",
          title: "Define the AI role",
          description:
            "Decide where AI creates value and where deterministic software should remain in control.",
        },
      ],
    },

    useCases: {
      eyebrow: "Where this solution creates value",
      title: "Bring AI, software and business workflows together around a focused product experience.",
      description: "Identify the core product journey where AI, data, software and integrations need to work together as one usable platform.",

      items: [
        {
          number: "01",
          title: "AI Product Workflows",
          description:
            "Build a product workflow that connects users, AI capabilities, data and the actions the business needs to support.",
          points: [
            "Connect users and AI",
            "Support business actions",
            "Create a focused product journey",
          ],
          icon: "Bot",
        },
        {
          number: "02",
          title: "AI-Assisted Operations",
          description:
            "Embed AI into a focused business process instead of treating the model as a standalone feature.",
          points: [
            "Embed AI into workflows",
            "Reduce repetitive work",
            "Keep human decisions visible",
          ],
          icon: "Cpu",
        },
        {
          number: "03",
          title: "Data & System Integration",
          description:
            "Connect the platform to the databases, APIs and existing software required by the core workflow.",
          points: [
            "Connect APIs and databases",
            "Synchronise required data",
            "Work with existing software",
          ],
          icon: "Database",
        },
        {
          number: "04",
          title: "Operational Controls",
          description:
            "Include permissions, review states, failure handling and ownership needed for real-world use.",
          points: [
            "Manage permissions",
            "Handle failures and review",
            "Define operational ownership",
          ],
          icon: "ShieldCheck",
        },
      ],
    },
journey: {
  eyebrow: "04 / From process to outcome",
  title: "From product idea to a usable AI platform.",
  intro:
    "A useful AI platform brings the interface, AI, data, integrations and operational controls together around one clear user journey.",

  steps: [
    {
      number: "01",
      title: "Define & Design",
      description:
        "Define the users, problem, workflow and useful result, then map the interface, backend, AI components, data sources and integrations required.",
      points: [
        {
          title: "Focused product scope",
          description: "Define the users, problem and core workflow before expanding the platform.",
        },
        {
          title: "Architecture planning",
          description: "Map the interface, backend, AI, data and integrations required for the first useful journey.",
        },
      ],
      review:
        "Keep the first release focused on a meaningful product journey.",
    },
    {
      number: "02",
      title: "Build & Expand",
      description:
        "Build the focused workflow with the required controls, evaluate how it performs in real use and use those learnings to guide future platform capabilities.",
      points: [
        {
          title: "Real-world validation",
          description: "Evaluate the focused workflow in actual use and use evidence to guide improvements.",
        },
        {
          title: "Controlled expansion",
          description: "Extend the platform from validated needs rather than adding unnecessary technology.",
        },
      ],
      review:
        "Expand from evidence rather than adding technology without a validated need.",
    },
  ],
},

    information: {
      eyebrow: "05 / The information the system needs",
      title: "A platform needs a clear relationship between users, data and AI.",
      description:
        "The architecture should define what information enters the system, how it is processed and who can access the result.",

      items: [
        {
          number: "01",
          title: "User and role information",
          description:
            "Define users, roles and the actions each role can perform.",
        },
        {
          number: "02",
          title: "Business data",
          description:
            "Identify the structured and unstructured information the platform depends on.",
        },
        {
          number: "03",
          title: "AI context",
          description:
            "Define the information and context the AI requires for useful outputs.",
        },
        {
          number: "04",
          title: "Integration requirements",
          description:
            "Identify the APIs, databases and existing software systems the platform needs to connect with.",
        },
      ],
    },

    evaluation: {
      eyebrow: "06 / Evaluate the workflow together",
      title: "The platform should prove the workflow before it expands.",
      description:
        "Evaluation should cover the user experience, AI behaviour, system reliability and operational boundaries.",

      items: [
        {
          number: "01",
          title: "Task completion",
          description:
            "Check whether users can complete the intended workflow successfully.",
        },
        {
          number: "02",
          title: "AI quality",
          description:
            "Evaluate model outputs against representative real-world tasks.",
        },
        {
          number: "03",
          title: "System reliability",
          description:
            "Review integrations, failures, latency and data handling.",
        },
        {
          number: "04",
          title: "Operational control",
          description:
            "Confirm that permissions, human review and failure states work as intended.",
        },
      ],
    },

    implementation: {
      eyebrow: "07 / What an implementation can include",
      title: "A complete AI platform foundation.",
      description:
        "The implementation can combine product design, frontend, backend, AI, data and integrations around the core business workflow.",

      items: [
        {
          number: "01",
          title: "AI product experience",
          description:
            "Responsive interfaces designed around the actual user task.",
        },
        {
          number: "02",
          title: "AI and data layer",
          description:
            "Models, retrieval, structured data and application logic required by the workflow.",
        },
        {
          number: "03",
          title: "Business integrations",
          description:
            "APIs, databases and existing software systems required by the platform.",
        },
        {
          number: "04",
          title: "Operational controls",
          description:
            "Permissions, review states, failure handling and ownership required for real-world operation.",
        },
      ],
    },

    faqs: [
      {
        question: "Can you build a complete AI platform?",
        answer:
          "Yes. A defined platform scope can include the interface, backend systems, AI components, data layer and required integrations.",
      },
      {
        question: "Can the platform use our internal data?",
        answer:
          "Yes, where the required access model, permissions, data flows and technical integrations are explicitly defined.",
      },
      {
        question: "Should we build everything at once?",
        answer:
          "Usually not. A focused first journey makes it easier to evaluate the product before expanding the platform.",
      },
      {
        question: "Can an MVP become the final platform?",
        answer:
          "It depends on how the first version is architected. Future requirements should be considered before choosing shortcuts that could create unnecessary rebuild work.",
      },
    ],

    cta: {
      eyebrow: "09 / Next step",
      title: "Discuss your AI platform",
      description:
        "Describe the product problem, users, systems involved and result you want the platform to provide.",
      buttonText: "Discuss your platform",
       href:"/contact/?topic=SOLCUSTOMAIPLATFORM",
    },
  },
];

export const solutionList = solutions;

export function getSolutionBySlug(
  slug: string
): SolutionData | undefined {
  return solutions.find(
    (solution) => solution.slug === slug
  );
}