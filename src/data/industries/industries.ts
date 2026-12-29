export type IndustryTheme = {
  accent: string;
  accentSoft: string;
  sectionBg: string;
  sectionBgAlt: string;
  darkBg: string;
  darkAccent: string;
};

export type IndustryFAQ = {
  question: string;
  answer: string;
};
export type IndustryOpeningPoint = {
  title: string;
  description: string;
};

export type IndustryOpening = {
  title: string;
  intro?: string;
  points: IndustryOpeningPoint[];
};
export type IndustryApplication = {
  title: string;
  description: string;
  image?: string;
  
};

export type IndustryWhereWeHelp = {
  title: string;
  description: string;
   image?: string;

};

export type IndustrySystemStep = {
  label: string;
  title: string;
  description: string;
  image?: string;
};

export type IndustryPrinciple = {
  title: string;
  description: string;
};

export type IndustryWhatToBring = {
  title: string;
  description: string;
};

export type IndustryPageData = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;

  theme: IndustryTheme;

  opening: {
    title: string;
    intro?: string;
    points: IndustryOpeningPoint[];
  };

  whereWeHelp: {
    title: string;
    intro?: string;
    items: IndustryWhereWeHelp[];
  };

  system: {
    title: string;
    intro?: string;
    steps: IndustrySystemStep[];
  };

  applications: {
    title: string;
    intro?: string;
    items: IndustryApplication[];
  };

  goodLooksLike: {
    title: string;
    intro?: string;
    items: IndustryPrinciple[];
  };

  model: {
    title: string;
    paragraphs: string[];
  };

 project?: {
  name: string;
  description: string;
  note: string;
  href: string;
  image: string;
  tags: string[];
};

  firstUseCase: {
    title: string;
    paragraphs: string[];
  };

  whatToBring: {
    title: string;
    intro?: string;
    items: IndustryWhatToBring[];
  };

  faqs: IndustryFAQ[];

  cta: {
    title: string;
    description: string;
    label: string;
    href: string;
  };

  heroVideo?: string;
  heroImage?: string;
};

export const industries: Record<string, IndustryPageData> = {
  // =========================================================
  // EDUCATION
  // =========================================================

  education: {
    slug: "education",
    name: "Education",
    eyebrow: "Industries / Education",

    title:
      "AI features built around a clear learning or operating task",

    intro:
      "Education applications need useful content, understandable interfaces and careful review of the answers they provide. Mentoroid can scope a learning feature or administrative workflow around the people who will use it.",

   theme: {
      accent: "#536FCE",
      accentSoft: "#E8ECFB",
      sectionBg: "#F3F5FC",
      sectionBgAlt: "#E9EDF8",
      darkBg: "#202B4A",
      darkAccent: "#8EA0F0",
    },

    opening: {
  title:
    "Design learning experiences around how people learn.",

  intro:
    "Start with a clear learning task and design the technology around it.",

  points: [
    {
      title: "Understand the learner",
      description:
        "Identify what students need to understand, practise or complete.",
    },
    {
      title: "Connect learning content",
      description:
        "Bring lessons, resources, assessments and knowledge into useful experiences.",
    },
    {
      title: "Keep learning reviewable",
      description:
        "Make AI-generated guidance clear, useful and easy for educators to review.",
    },
  ],
},

  whereWeHelp: {
  title: "Where AI can support the learning workflow",

  intro:
    "Mentoroid connects industry context, data, models and automation into systems that work in the real world. The strongest opportunities are usually focused on a specific learning, teaching or administrative task rather than a broad promise to automate education.",

  items: [
    {
      title: "Learning assistance",
      description:
        "AI that helps learners understand concepts, ask questions and work through difficult material.",
      image: "/assets/industries/education/learning-assistances.webp",
    },

    {
      title: "Interactive learning experiences",
      description:
        "Turn static educational content into guided and more engaging learning experiences.",
      image: "/assets/industries/education/interactive-learnings.webp",
    },

    {
      title: "Education operations",
      description:
        "Reduce repetitive enquiry and admin work while keeping key decisions reviewable.",
      image: "/assets/industries/education/education-operation.webp",
    },
  ],
},

    system: {
      title: "Turning Industry Challenges Into Intelligent Business Solutions",

      intro:
        "A thoughtful education experience brings trusted content, intuitive interaction and the right human oversight together.",

      steps: [
        {
          label: "01",
          title: "Approved content",
          description:
            "The system works from selected learning material, policies or other sources that have an identified owner.",
             image: "https://images.pexels.com/photos/9301260/pexels-photo-9301260.jpeg",
        },
        {
          label: "02",
          title: "User interaction",
          description:
            "Learners or staff interact through a focused interface designed around the specific task.",
              image: "https://images.pexels.com/photos/4261790/pexels-photo-4261790.jpeg",
        },
        {
          label: "03",
          title: "AI response",
          description:
            "The system retrieves or generates information within the defined scope and makes its limitations understandable.",
          image: "https://images.pexels.com/photos/8294827/pexels-photo-8294827.jpeg",
        },
        {
          label: "04",
          title: "Human review",
          description:
            "Educators or responsible staff can review, correct or escalate outputs where the task requires judgment.", 
          image: "https://images.pexels.com/photos/8423075/pexels-photo-8423075.jpeg",
        },
      ],
    },

applications: {
  title: "Applications worth assessing",

  items: [
    {
      title: "Tutor-style interfaces",
      description:
        "A tutor-style interface can help a learner ask questions about selected content.",
      image:
        "https://images.pexels.com/photos/7012260/pexels-photo-7012260.jpeg",
    },

    {
      title: "Interactive learning",
      description:
        "Interactive learning applications can combine explanations, simulations and practice activities.",
      image:
        "https://images.pexels.com/photos/35745585/pexels-photo-35745585.jpeg",
    },

    {
      title: "Enquiry workflows",
      description:
        "An enquiry workflow can organise admissions or course questions for staff.",
      image:
        "https://images.pexels.com/photos/12940639/pexels-photo-12940639.jpeg",
    },
  ],
},
    goodLooksLike: {
      title: "What good looks like",

      intro:
        "The strongest education applications make their content, boundaries and review process clear.",

      items: [
        {
          title: "Clear source material",
          description:
            "Users can understand where the information comes from and which content the system is designed to use.",
        },
        {
          title: "Age-appropriate interaction",
          description:
            "The interface and information flow match the intended learner group and use context.",
        },
        {
          title: "Visible limitations",
          description:
            "The system does not present uncertain or unsupported information as confirmed fact.",
        },
        {
          title: "Human review",
          description:
            "Educators and responsible staff remain involved where assessment, safeguarding or other important decisions are required.",
        },
      ],
    },

    model: {
      title: "The information and review model",

      paragraphs: [
        "Use approved learning material and assign a content owner. Define how corrections and curriculum changes are handled. Assess whether the source, language and difficulty are appropriate for the intended users.",

        "If children or sensitive learner information are involved, data collection, access and safeguarding requirements need review for the intended deployment before release.",
      ],
    },

//    project: {
//   name: "LearnSphere",

//   description:
//     "LearnSphere appears in the Mentoroid portfolio as an educational platform combining science and maths content, interactive simulations and an AI tutor. It provides an example to explore when discussing the relationship between an assistant and a wider learning interface.",

//   note:
//     "The project listing does not establish improved learning outcomes or institutional adoption. Any such claim would require its own evidence.",

//   href: "/work/learnsphere/",

//   image: "/assets/industries/education/learnsphere.webp",

//   tags: [
//     "Education",
//     "AI Tutor",
//     "Interactive Learning",
//   ],
// },

    firstUseCase: {
      title: "Start with a reviewable first use case",

      paragraphs: [
        "Bring the learning or administrative task, the intended users and examples of approved content.",

        "A useful first scope defines what the system should answer, what it should avoid and how an educator or staff member reviews the result.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      intro:
        "A clear starting point helps us understand the workflow before deciding on the technology.",

      items: [
        {
          title: "The learning task",
          description:
            "Describe what the learner, educator or staff member needs to accomplish.",
        },
        {
          title: "The users",
          description:
            "Identify who will use the system and what level of access each role requires.",
        },
        {
          title: "The content",
          description:
            "Share examples of approved learning material, policies or knowledge sources.",
        },
        {
          title: "The review process",
          description:
            "Explain where educators or staff need to check, correct or approve an output.",
        },
      ],
    },

    faqs: [
      {
        question: "Can an assistant follow our learning content?",
        answer:
          "The sources, subject coverage and update process can be assessed as part of the scope. A subject reviewer should check the application's answers and limitations.",
      },
      {
        question: "Can it grade students?",
        answer:
          "Assessment decisions require a separate scope and qualified review. The general learning-assistant offer should not imply validated grading capability.",
      },
      {
        question: "Can the system be used by children?",
        answer:
          "That requires an age-appropriate design and review of data handling, safeguarding and applicable requirements. Do not treat a public demonstration as approval for a school deployment.",
      },
      {
        question: "How should we evaluate it?",
        answer:
          "Use representative questions, educator review and task-specific criteria. Measured learning gains require a suitable evaluation beyond software functionality.",
      },
    ],

    cta: {
      title: "Ready to Discuss your education workflow?",
      description:
        "Describe the task, the systems involved and the result you need. Start with a non-sensitive project overview.",
      label: "Start your education workflow",
      href: "/contact/?topic=INDEDUCATION",
    },
heroVideo:
    "https://www.pexels.com/download/video/8342495/",

  heroImage:
    "/assets/industries/education/hero.webp",
  },

  // =========================================================
  // AGRICULTURE
  // =========================================================

  agriculture: {
    slug: "agriculture",
    name: "Agriculture",
    eyebrow: "Industries / Agriculture",

    title:
      "Agriculture applications shaped by the data and conditions of the task",

    intro:
      "A crop-related model or image feature needs to be evaluated in the context where it will be used. Mentoroid can assess a defined agriculture application and the data, interface and review requirements behind it.",

   theme: {
      accent: "#6F8F3D",
      accentSoft: "#EAF0DE",
      sectionBg: "#F3F6EC",
      sectionBgAlt: "#E8EFDC",
      darkBg: "#263323",
      darkAccent: "#A9C477",
    },

    opening: {
  title:
    "Turn field data into better decisions.",

  intro:
    "The right system starts with understanding what information is available and what decision it needs to support.",

  points: [
    {
      title: "Work With Real Field Data",
      description:
        "Design around images, weather, crop conditions and other available data.",
    },
    {
      title: "Turn Signals Into Insights",
      description:
        "Use AI and machine learning to identify patterns that support better decisions.",
    },
    {
      title: "Make Outputs Reviewable",
      description:
        "Present predictions and recommendations clearly so teams can validate them.",
    },
  ],
},

  whereWeHelp: {
  title: "Where AI can support agricultural decisions",
  intro:
    "Agriculture applications need to account for the data, environmental conditions and domain expertise behind the task.",
  items: [
    {
      title: "Crop and field information",
      description:
        "Organise agricultural data and surface relevant information around a defined crop, location or operational task.",
        image: "/assets/industries/agriculture/crop-informations.webp"
    },
    {
      title: "Image-based analysis",
      description:
        "Assess whether image models can support a defined visual task while accounting for lighting, crop, geography and capture conditions.",
        image: "/assets/industries/agriculture/image-analysiss.webp"
    },
    {
      title: "Reviewable recommendations",
      description:
        "Present model outputs with their supporting information, limitations and appropriate domain review.",
        image: "/assets/industries/agriculture/reviewable-recommendation.webp"
    }
  ]
},
system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "A useful agriculture system connects field information, model processing and human interpretation.",

  steps: [
    {
      label: "01",
      title: "Capture the input",
      description:
        "Collect the required image, crop, environmental or operational information under defined conditions.",
      image:
        "https://images.pexels.com/photos/618277/pexels-photo-618277.jpeg",
    },
    {
      label: "02",
      title: "Process the data",
      description:
        "The model or software processes the input according to its supported data and operating conditions.",
      image:
        "https://images.pexels.com/photos/38477548/pexels-photo-38477548.jpeg",
    },
    {
      label: "03",
      title: "Present the result",
      description:
        "The application presents the output together with relevant context and limitations.",
      image:
        "https://images.pexels.com/photos/5622475/pexels-photo-5622475.jpeg",
    },
    {
      label: "04",
      title: "Review the result",
      description:
        "A responsible user or domain expert can interpret the result before making an important decision.",
      image:
        "https://images.pexels.com/photos/5292262/pexels-photo-5292262.jpeg",
    },
  ],
},

    applications: {
  title: "Applications worth exploring",

  items: [
    {
      title: "Data coverage",
      description:
        "Review data quality and coverage. Crop variety, geography, season and capture conditions can affect how representative the dataset is.",
        image:"https://images.pexels.com/photos/21578861/pexels-photo-21578861.jpeg",
    },
    {
      title: "Image conditions",
      description:
        "Assess lighting, background, image quality and supported conditions. Controlled samples may not reflect real field variation.",
      image:
        "https://images.pexels.com/photos/5230957/pexels-photo-5230957.jpeg",
    },
    {
      title: "Reviewable outputs",
      description:
        "Make inputs, supported conditions and uncertainty visible, so users can identify unsuitable inputs or uncertain results.",
      image:
        "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=1600&q=85",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Representative data",
          description:
            "The dataset reflects the crops, regions, conditions and variation relevant to the intended application.",
        },
        {
          title: "Known operating conditions",
          description:
            "Users understand what inputs the system supports and where performance has not been established.",
        },
        {
          title: "Understandable outputs",
          description:
            "Results are presented with enough context for users to interpret them appropriately.",
        },
        {
          title: "Domain review",
          description:
            "Agricultural decisions remain subject to appropriate expert interpretation and validation.",
        },
      ],
    },

    model: {
      title: "Make limitations visible in the interface",

      paragraphs: [
        "Explain the inputs the feature expects and the conditions it supports. Give users a way to recognise an unsuitable input or uncertain result and seek appropriate review.",

        "Avoid a single confident label when the application needs context or a human decision. The workflow should preserve the information needed to investigate a result.",
      ],
    },

    project: {
  name: "AgriTech",

  description:
    "Mentoroid's portfolio lists AgriTech with crop-related model features and plant disease detection. It offers a starting point for discussing how models and application interfaces can be combined.",

  note:
    "The project listing does not establish field performance, yield improvement or suitability across regions. Those claims require defined evidence and expert review.",

  href: "/work/agritech/",

  image: "/assets/industries/agriculture/agritech.webp",

  tags: [
    "Agriculture",
    "Computer Vision",
    "ML",
  ],
},

    firstUseCase: {
      title: "A practical first scope",

      paragraphs: [
        "Bring the target user, intended task, available data and operating conditions.",

        "Agree a limited use context, a baseline and the evaluation needed before wider use. Include the domain expertise required to interpret the result.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The field task",
          description:
            "Describe the agricultural decision or workflow the application should support.",
        },
        {
          title: "Available data",
          description:
            "Identify the images, records, sensor data or other information currently available.",
        },
        {
          title: "Operating conditions",
          description:
            "Describe the crop, geography, season and conditions in which the system will be used.",
        },
        {
          title: "Domain review",
          description:
            "Identify the agricultural expert responsible for reviewing outputs and interpreting limitations.",
        },
      ],
    },

    faqs: [
      {
        question: "Can the model work across all crops and regions?",
        answer:
          "Coverage depends on the data and validation. Do not assume performance transfers to a different crop, geography or operating condition.",
      },
      {
        question: "Can images identify a plant condition reliably?",
        answer:
          "That must be assessed for the specific image task, dataset and conditions. A demonstration does not establish general diagnostic accuracy.",
      },
      {
        question: "Can you promise higher crop yield?",
        answer:
          "No general yield promise is supported by the published portfolio. Any outcome claim requires a defined deployment and suitable measurement.",
      },
      {
        question: "What should we prepare for an initial discussion?",
        answer:
          "Describe the decision, users and conditions, then identify authorized sample data and the domain expert who can review the proposed application.",
      },
    ],

    cta: {
      title: "Ready to Discuss your agriculture use case?",
      description:
        "Describe the task, the systems involved and the result you need. Start with a non-sensitive project overview.",
      label: "Start your agriculture use case",
      href: "/contact/?topic=INDAGRICULTURE",
    },

   heroVideo:
    "https://www.pexels.com/download/video/16648081/",

  heroImage:
    "/assets/industries/agriculture/hero.webp",
  },

  // =========================================================
  // ECOMMERCE
  // =========================================================

  ecommerce: {
    slug: "ecommerce",
    name: "Ecommerce",
    eyebrow: "Industries / Ecommerce",

    title:
      "Connect product questions and order workflows with the systems behind them",

    intro:
      "Ecommerce workflows bring together product information, customer requests and changing order records. Mentoroid can assess a focused AI or automation feature around the systems and policies your business already uses.",

   theme: {
      accent: "#B7653C",
      accentSoft: "#F6E8E0",
      sectionBg: "#FBF3EE",
      sectionBgAlt: "#F4E5DB",
      darkBg: "#402A20",
      darkAccent: "#E0A083",
    },

    opening: {
  title:
    " Turn every customer interaction count",

  intro:
    "Start with the point where customers or teams lose the most time.",

  points: [
    {
      title: "Understand The Product",
      description:
        "Make product information easier for customers and teams to discover.",
    },
    {
      title: "Connect Customer Context",
      description:
        "Bring orders, accounts and previous interactions into the workflow.",
    },
    {
      title: "Automate The Next Action",
      description:
        "Move from answering questions to safely completing supported actions.",
    },
  ],
},

   whereWeHelp: {
  title: "Where AI can reduce commerce friction",
  intro:
    "The strongest opportunities connect customer questions and repetitive operations to the authoritative systems already running the business.",
  items: [
    {
      title: "Product knowledge",
      description:
        "Help customers and teams find accurate information from approved catalogue and product sources.",
        image: "/assets/industries/ecommerce/product-knowledge.webp"
    },
    {
      title: "Order support",
      description:
        "Retrieve authorized order information and prepare responses around current customer records.",
        image: "/assets/industries/ecommerce/order-support.webp"
    },
    {
      title: "Controlled operations",
      description:
        "Connect approved workflows to actions such as routing, escalation or order handling without bypassing permissions.",
        image: "/assets/industries/ecommerce/controlled-operations.webp"
    }
  ]
},

   system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "A commerce workflow should separate information retrieval from actions that change customer or order records.",

  steps: [
    {
      label: "01",
      title: "Understand the request",
      description:
        "Identify whether the customer needs product information, account information or an operational action.",
      image:
        "https://images.pexels.com/photos/7679876/pexels-photo-7679876.jpeg",
    },
    {
      label: "02",
      title: "Retrieve the source",
      description:
        "Use the authorized catalogue, customer record or operational system relevant to the request.",
      image:
        "https://images.pexels.com/photos/7620568/pexels-photo-7620568.jpeg",
    },
    {
      label: "03",
      title: "Prepare the response",
      description:
        "Generate or structure an answer within the approved information and business rules.",
      image:
        "https://images.pexels.com/photos/5926242/pexels-photo-5926242.jpeg",
    },
    {
      label: "04",
      title: "Escalate or act",
      description:
        "Route exceptions to a person or perform an authorized action only when permissions and approval requirements are defined.",
      image:
        "https://images.pexels.com/photos/3585088/pexels-photo-3585088.jpeg",
    },
  ],
},

   applications: {
  title: "Commerce applications worth exploring",

  items: [
    {
      title: "Product information",
      description:
        "A question about materials or dimensions may use approved catalogue content.",
      image:
        "https://images.pexels.com/photos/6956915/pexels-photo-6956915.jpeg",
    },
    {
      title: "Account information",
      description:
        "A request about an individual order needs identity checks and access to the correct record.",
      image:
        "https://images.pexels.com/photos/23496602/pexels-photo-23496602.jpeg",
    },
    {
      title: "Controlled actions",
      description:
        "Never invent stock, delivery, refund, or pricing details; use authorized sources and provide a review route when unavailable.",
      image:
        "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1600&q=85",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Current information",
          description:
            "Product, stock and order information comes from the appropriate source rather than generated assumptions.",
        },
        {
          title: "Clear permissions",
          description:
            "The system distinguishes between reading information and changing a customer or order record.",
        },
        {
          title: "Useful escalation",
          description:
            "Exceptions reach the right person with enough context to continue the task.",
        },
        {
          title: "Traceable actions",
          description:
            "Important operational actions have clear authorization and review requirements.",
        },
      ],
    },

    model: {
      title: "An example order-support workflow",

      paragraphs: [
        "A customer provides the information needed for an authorized lookup. The workflow checks the current record, prepares an answer within the approved policy and escalates an exception with context.",

        "Changing a shipment, issuing a refund or cancelling an order is a separate action. Define permissions and approval requirements before enabling those operations.",

        "Test product variants, incomplete orders, unavailable systems and policy exceptions. Check that the destination record matches the action shown to the user.",
      ],
    },

    firstUseCase: {
      title: "Scope from your existing environment",

      paragraphs: [
        "Bring the commerce platform, support tools, catalogue sources and policies involved.",

        "We can assess the available integrations and define a first workflow with a clear operating owner.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The customer task",
          description:
            "Describe the recurring question or support problem customers currently face.",
        },
        {
          title: "Commerce systems",
          description:
            "Identify the store platform, catalogue, CRM, support tools or order systems involved.",
        },
        {
          title: "Business rules",
          description:
            "Share the policies that determine what the system can say, recommend or change.",
        },
        {
          title: "Escalation points",
          description:
            "Identify which requests require a person and who owns those exceptions.",
        },
      ],
    },

    faqs: [
      {
        question: "Can AI answer from our product catalogue?",
        answer:
          "The catalogue and update process can be reviewed for a suitable retrieval or structured lookup approach. Accuracy depends on current, usable source information.",
      },
      {
        question: "Can it change orders automatically?",
        answer:
          "Only when the relevant operation, permissions and approval rules are explicitly scoped. Reading a status and changing an order have different requirements.",
      },
      {
        question: "Can we use our existing store platform?",
        answer:
          "We assess the operations and access available through the platform and your account. Platform names alone do not establish integration feasibility.",
      },
      {
        question: "Will it increase sales?",
        answer:
          "That cannot be assumed from implementation. Define the customer problem and measure outcomes using suitable business data.",
      },
    ],

    cta: {
      title: "Ready to Discuss your commerce workflow?",
      description:
        "Describe the task, the systems involved and the result you need. Start with a non-sensitive project overview.",
      label: "Start your commerce workflow",
      href: "/contact/?topic=INDECOMMERCE",
    },

   heroVideo:
    "https://www.pexels.com/download/video/7680111/",

  heroImage:
    "/assets/industries/ecommerce/hero.webp",
  },

  // =========================================================
  // PROFESSIONAL SERVICES
  // =========================================================

  "professional-services": {
    slug: "professional-services",
    name: "Professional Services",
    eyebrow: "Industries / Professional Services",

    title:
      "Give service teams a clearer route from enquiry to delivery",

    intro:
      "Professional service work often moves through enquiries, documents and internal knowledge. Mentoroid can assess where software and AI can organise that work while keeping important judgment with the responsible people.",

  theme: {
      accent: "#6C6478",
      accentSoft: "#ECE9F0",
      sectionBg: "#F4F2F6",
      sectionBgAlt: "#EBE8EF",
      darkBg: "#2F2B36",
      darkAccent: "#AAA2B9",
    },

    opening: {
  title:
    "Turn expertise into a smoother workflow.",

  intro:
    "Focus on the repetitive information work surrounding expertise, not on replacing the expertise itself.",

  points: [
    {
      title: "Structure Intake",
      description:
        "Capture the right information before work enters the delivery process.",
    },
    {
      title: "Qualify Opportunities",
      description:
        "Use structured information to prioritise enquiries and next steps.",
    },
    {
      title: "Support Delivery",
      description:
        "Connect documents, knowledge and workflows so teams spend less time searching.",
    },
  ],
},
   whereWeHelp: {
  title: "Where AI can support service delivery",
  intro:
    "Professional work often depends on enquiries, documents and internal knowledge moving between people. The opportunity is to organize that work without replacing professional judgment.",
  items: [
    {
      title: "Structured enquiries",
      description:
        "Capture the information needed to understand a request and route it to the right person.",
        image: "/assets/industries/professional-services/structured-enquiry.webp",
    },
    {
      title: "Document workflows",
      description:
        "Extract defined information from documents and prepare it for review.",
        image: "/assets/industries/professional-services/document-workflows.webp",  
    },
    {
      title: "Knowledge access",
      description:
        "Help teams retrieve approved internal information while respecting access and confidentiality requirements." ,
        image: "/assets/industries/professional-services/knowledge-access.webp"
    }
  ]
},

   system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "The system should organise information while keeping professional judgment and client commitments with the responsible team.",

  steps: [
    {
      label: "01",
      title: "Capture the enquiry",
      description:
        "Collect the information required to understand the request and determine who should handle it.",
      image:
        "https://images.pexels.com/photos/6930432/pexels-photo-6930432.jpeg",
    },
    {
      label: "02",
      title: "Organise the information",
      description:
        "Structure relevant documents, knowledge and client information according to the defined workflow.",
      image:
        "https://images.pexels.com/photos/7698828/pexels-photo-7698828.jpeg",
    },
    {
      label: "03",
      title: "Prepare the work",
      description:
        "Generate summaries, draft information or structured outputs that help the responsible team continue the process.",
      image:
        "https://images.pexels.com/photos/6803521/pexels-photo-6803521.jpeg",
    },
    {
      label: "04",
      title: "Review and deliver",
      description:
        "The appropriate professional reviews the result before advice, approval or client commitment is made.",
      image:
        "https://images.pexels.com/photos/6814524/pexels-photo-6814524.jpeg",
    },
  ],
},

   applications: {
  title: "	Applications worth assessing",

  items: [
    {
      title: "Structured intake",
      description:
        "Collect the details needed to assess a request and route it to an owner.",
      image:
        "https://images.pexels.com/photos/7869111/pexels-photo-7869111.jpeg",
    },
    {
      title: "Qualification",
      description:
        "Apply approved qualification rules and keep uncertain cases available for review.",
      image:
        "https://images.pexels.com/photos/6814523/pexels-photo-6814523.jpeg",
    },
    {
      title: "Responsible follow-up",
      description:
"Don’t assume budget, suitability, or legal status. Follow up only with approved content and permitted channels.",
    image:
        "https://images.pexels.com/photos/7433900/pexels-photo-7433900.jpeg",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Clear ownership",
          description:
            "Every workflow has a responsible person or team who can review and continue the work.",
        },
        {
          title: "Controlled information",
          description:
            "Client and internal information is handled according to defined access and data-flow requirements.",
        },
        {
          title: "Reviewable outputs",
          description:
            "AI-generated or extracted information can be checked before it becomes advice or a client commitment.",
        },
        {
          title: "Visible exceptions",
          description:
            "Unclear requests, missing information and unusual cases remain visible instead of being silently automated.",
        },
      ],
    },

    model: {
      title: "Document and knowledge workflows",

      paragraphs: [
        "A document workflow can extract defined fields and present exceptions to a reviewer. A knowledge assistant can help staff search approved sources with appropriate access.",

        "Confidential client material needs a documented data flow and access plan. A summary does not remove the obligations attached to the source information.",

        "The application should make its supporting information and limits understandable. Advice, approvals and client commitments remain subject to the practice's review requirements.",
      ],
    },

    firstUseCase: {
      title: "Keep professional decisions reviewable",

      paragraphs: [
        "Identify where a person signs off and how corrections are captured. A useful automation should make responsibility clearer.",

        "Share a non-sensitive overview of the current process, the tools involved and the points where work is delayed or repeated. We can assess a first application and the information needed to scope it.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The service process",
          description:
            "Describe the workflow from initial enquiry through delivery or completion.",
        },
        {
          title: "Existing documents",
          description:
            "Identify templates, policies, forms or internal knowledge used during the process.",
        },
        {
          title: "Responsible people",
          description:
            "Identify who reviews information, approves work and makes professional decisions.",
        },
        {
          title: "Repeated work",
          description:
            "Highlight the tasks that are manually repeated, delayed or difficult to organise.",
        },
      ],
    },

    faqs: [
      {
        question: "Can AI produce client-ready advice?",
        answer:
          "Any advice workflow needs use-specific review and qualified oversight. The general offer covers defined software tasks and should not imply professional accreditation.",
      },
      {
        question: "Can it use confidential documents?",
        answer:
          "Only after authorization and review of access, data flows, providers and retention requirements. Keep sensitive material out of the initial public enquiry.",
      },
      {
        question: "Can the process stay under human control?",
        answer:
          "Yes. Define approval points and the actions that remain with the responsible staff. The workflow can prepare information without taking the final action.",
      },
      {
        question: "Where should a small team start?",
        answer:
          "Choose one recurring task with clear inputs, an owner and an output that can be evaluated. Existing rules and templates may be part of the solution.",
      },
    ],

    cta: {
      title: "Ready to Discuss operating workflow?",
      description:
        "Describe the task, the systems involved and the result you need. Start with a non-sensitive project overview.",
      label: "Start your operating workflow",
      href: "/contact/?topic=IND04",
    },
 heroVideo:
    "https://www.pexels.com/download/video/7691553/",

  heroImage:
    "/assets/industries/professional-services/hero.webp",
  },

  // =========================================================
  // STARTUPS & SAAS
  // =========================================================

  startups: {
    slug: "startups",
    name: "Startups & SaaS",
    eyebrow: "Industries / Startups & SaaS",

    title:
      "Build AI and software features around the product your team is already creating",

    intro:
      "Startups and SaaS teams often need to introduce new product capabilities without creating unnecessary technical complexity. Mentoroid can assess a defined AI feature, workflow or software requirement around the product, users and systems already in place.",

  theme: {
      accent: "#4D6FFF",
      accentSoft: "#E8ECFF",
      sectionBg: "#F2F4FF",
      sectionBgAlt: "#E9EDFF",
      darkBg: "#202A52",
      darkAccent: "#91A3FF",
    },

    opening: {
  title:
    "Turn smarter products around real user needs..",

  intro:
    "Start with a product capability or workflow where intelligent software can create a clear advantage.",

  points: [
    {
      title: "Add AI Capabilities",
      description:
        "Introduce AI capabilities that directly improve the product experience.",
    },
    {
      title: "Connect The Knowledge",
      description:
        "Build assistants and retrieval systems around your product's own information.",
    },
      {
        title: "Automate The Workflow",
      description:
        "Turn repetitive product or internal processes into reliable automated flows.",
    },
  ],
},
   whereWeHelp: {
  title: "Where AI can become part of the product",
  intro:
    "For product teams, the opportunity is often not a separate AI tool but a focused capability embedded into an existing user workflow.",
  items: [
    {
      title: "AI product features",
      description:
        "Introduce focused AI capabilities around a specific user problem inside an existing product.",
        image: "/assets/industries/startups/ai-product-feature.webp",
    },
    {
      title: "Knowledge experiences",
      description:
        "Connect users with approved product, customer or internal information through a useful interface.",
        image: "/assets/industries/startups/knowledge-experience.webp",
    },
    {
      title: "Workflow automation",
      description:
        "Connect repetitive product or operational tasks across APIs, systems and internal tools.",
        image: "/assets/industries/startups/workflow-automations.webp",
    }
  ]
},
   system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "The AI layer should fit into the product architecture, permissions and user experience already defined by the team.",

  steps: [
    {
      label: "01",
      title: "Define the user task",
      description:
        "Identify what the user is trying to accomplish and where the current product experience creates friction.",
      image:
        "https://images.pexels.com/photos/6914464/pexels-photo-6914464.jpeg",
    },
    {
      label: "02",
      title: "Connect the information",
      description:
        "Identify the APIs, databases, documents and product information the feature needs to access.",
      image:
        "https://images.pexels.com/photos/7606027/pexels-photo-7606027.jpeg",
    },
    {
      label: "03",
      title: "Build the AI layer",
      description:
        "Use retrieval, generation, classification or automation according to the actual product requirement.",
      image:
        "https://images.pexels.com/photos/9486890/pexels-photo-9486890.jpeg",
    },
    {
      label: "04",
      title: "Integrate and evaluate",
      description:
        "Connect the feature to the product and evaluate representative tasks, failure cases and user experience.",
      image:
        "https://images.pexels.com/photos/6914649/pexels-photo-6914649.jpeg",
    },
  ],
},

  applications: {
  title: "Product applications worth exploring",

  items: [
    {
      title: "AI product features",
      description:
        "Add focused AI capabilities to an existing SaaS product around a defined user task or workflow.",
      image:
        "https://images.pexels.com/photos/5685765/pexels-photo-5685765.jpeg",
    },
    {
      title: "Knowledge assistants",
      description:
        "Create interfaces that retrieve information from approved product, customer or internal knowledge sources.",
      image:
        "https://images.pexels.com/photos/7794037/pexels-photo-7794037.jpeg",
    },
    {
      title: "Workflow automation",
      description:
        "Connect repetitive product or operational tasks across APIs, business systems and internal tools.",
      image:
        "https://images.pexels.com/photos/9034244/pexels-photo-9034244.jpeg",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Product-first design",
          description:
            "The AI feature solves a defined user problem instead of existing as technology without a clear purpose.",
        },
        {
          title: "Clear permissions",
          description:
            "Users and systems only access the information and actions appropriate to their role.",
        },
        {
          title: "Reliable boundaries",
          description:
            "The product makes unavailable information, uncertainty and unsupported actions understandable.",
        },
        {
          title: "Measured usefulness",
          description:
            "The feature is evaluated against representative product tasks and user requirements.",
        },
      ],
    },

    model: {
      title: "Fit the AI layer into the product",

      paragraphs: [
        "Define the information sources, user permissions and actions available to the system. Retrieval, generation and automation should each have a clear role in the workflow.",

        "Review failure cases, unavailable information and actions that require approval. The system should make important boundaries visible instead of presenting uncertain output as a confirmed result.",
      ],
    },

    firstUseCase: {
      title: "Start with one product or workflow",

      paragraphs: [
        "Bring the user problem, existing product flow, relevant APIs or data sources and examples of the current experience.",

        "A useful first scope defines the expected input, output, evaluation criteria and ownership before expanding the feature across the wider product.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The product problem",
          description:
            "Describe the user experience or operational problem you want to improve.",
        },
        {
          title: "Existing architecture",
          description:
            "Identify the relevant frontend, backend, APIs, databases or third-party systems.",
        },
        {
          title: "Data and knowledge",
          description:
            "Identify the information sources the AI feature may need to use.",
        },
        {
          title: "Success criteria",
          description:
            "Explain how the team will decide whether the feature is useful and ready to expand.",
        },
      ],
    },

    faqs: [
      {
        question: "Can you add AI to an existing SaaS product?",
        answer:
          "The existing product architecture, APIs, data sources and user workflow can be assessed to determine an appropriate integration approach.",
      },
      {
        question: "Can you build a complete AI SaaS product?",
        answer:
          "Yes, a defined product scope can include the application interface, backend systems, AI components and required integrations. The exact architecture depends on the product requirements.",
      },
      {
        question: "Can AI access our internal product data?",
        answer:
          "Only through an explicitly defined access and data flow. Permissions, source quality and handling requirements should be reviewed before connecting internal information.",
      },
      {
        question: "Where should a startup begin?",
        answer:
          "Choose one user or operational problem with clear inputs, an expected output and a way to evaluate whether the feature is useful.",
      },
    ],

    cta: {
      title: "Ready to Discuss your startup workflow?",
      description:
        "Describe the product problem, systems involved and result you need. Start with a non-sensitive project overview.",
      label: "Start your startup workflow",
      href: "/contact/?topic=INDSTARTUP",
    },

    heroVideo:
    "https://www.pexels.com/download/video/7414127/",

  heroImage:
    "/assets/industries/startups/hero.webp",
  },

  // =========================================================
  // HEALTHCARE
  // =========================================================

  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    eyebrow: "Industries / Healthcare",

    title:
      "Build healthcare workflows around reliable information and clearly defined human review",

    intro:
      "Healthcare applications can involve sensitive information, multiple users and workflows where reliability matters. Mentoroid can assess a defined AI or software application around approved information, operational requirements and appropriate review.",

   theme: {
      accent: "#3D8F8A",
      accentSoft: "#E2F0EE",
      sectionBg: "#F0F7F6",
      sectionBgAlt: "#E5F1EF",
      darkBg: "#213D3B",
      darkAccent: "#88C5C0",
    },

    opening: {
  title:
    "Turn healthcare workflows clearer and more connected.",

  intro:
    "Healthcare AI needs to fit carefully into existing processes rather than operate as an isolated layer.",

  points: [
    {
      title: "Structure Information",
      description:
        "Bring relevant clinical, administrative or operational information into useful workflows.",
    },
    {
      title: "Reduce Repetitive Work",
      description:
        "Automate bounded tasks while keeping people responsible for important decisions.",
    },
    {
      title: "Design For Control",
      description:
        "Make access, review, escalation and system boundaries clear from the start.",
    },
  ],
},

   whereWeHelp: {
  title: "Where AI can support healthcare workflows",
  intro:
    "Healthcare applications need clearly defined users, information sources and review responsibilities.",
  items: [
    {
      title: "Knowledge access",
      description:
        "Help authorized users retrieve information from approved healthcare documents, policies or organizational knowledge.",
         image: "/assets/industries/healthcare/knowledge-access.webp",
    },
    {
      title: "Administrative workflows",
      description:
        "Organize repetitive information-handling and operational tasks around clearly defined processes.",
         image: "/assets/industries/healthcare/administrative-workflows.webp",
    },
    {
      title: "Information interfaces",
      description:
        "Build focused interfaces around approved information while keeping professional review where it belongs.",
         image: "/assets/industries/healthcare/information-interfaces.webp",
    }
  ]
},
   system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "A healthcare workflow should make information sources, access boundaries and professional review visible.",

  steps: [
    {
      label: "01",
      title: "Define the workflow",
      description:
        "Identify the users, task, information and operational context the application will support.",
      image:
        "https://images.pexels.com/photos/8376190/pexels-photo-8376190.jpeg",
    },
    {
      label: "02",
      title: "Control access",
      description:
        "Define which users can access which information and how that information moves through the system.",
      image:
        "https://images.pexels.com/photos/7578797/pexels-photo-7578797.jpeg",
    },
    {
      label: "03",
      title: "Support the task",
      description:
        "Provide retrieval, automation or software functionality within the approved scope.",
      image:
        "https://images.pexels.com/photos/5998481/pexels-photo-5998481.jpeg",
    },
    {
      label: "04",
      title: "Review the result",
      description:
        "Preserve appropriate professional review where the workflow requires judgment or clinical oversight.",
      image:
        "https://images.pexels.com/photos/5998465/pexels-photo-5998465.jpeg",
    },
  ],
},
   applications: {
  title: "Applications worth assessing",

  items: [
    {
      title: "Healthcare knowledge assistants",
      description:
        "Help authorized users retrieve information from approved healthcare documents, policies or organizational knowledge.",
      image:
        "https://images.pexels.com/photos/5998475/pexels-photo-5998475.jpeg",
    },
    {
      title: "Administrative workflows",
      description:
        "Organise repetitive enquiries, information handling and other defined operational tasks.",
      image:
        "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1600&q=85",
    },
    {
      title: "Information interfaces",
      description:
        "Build focused software interfaces around approved healthcare information and clearly defined user needs.",
      image:
        "https://images.pexels.com/photos/4227112/pexels-photo-4227112.jpeg",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Approved information",
          description:
            "The system uses defined sources with an identifiable owner and appropriate update process.",
        },
        {
          title: "Controlled access",
          description:
            "Users can only access information relevant to their role and authorized workflow.",
        },
        {
          title: "Clear limitations",
          description:
            "The application does not present unvalidated output as a clinical or professional conclusion.",
        },
        {
          title: "Human responsibility",
          description:
            "Qualified staff remain responsible for decisions that require professional or clinical judgment.",
        },
      ],
    },
//     project: {
//   name: "HealthTech",
//   description:
//     "Mentoroid's healthcare-focused work explores how AI and machine learning can support healthcare applications, intelligent information systems and data-driven workflows.",
//   note:
//     "The project listing does not establish clinical effectiveness, diagnostic accuracy or regulatory approval. Any such claims require independent validation and appropriate healthcare oversight.",
//   href: "/work/healthtech/",
//   image: "/assets/industries/healthcare/healthtech.webp",
//   tags: ["Healthcare", "AI / ML", "Data Intelligence"],
// },

    model: {
      title: "Keep information, access and review connected",

      paragraphs: [
        "Identify the approved sources the application can use and define who can access them. Sensitive information requires an explicit data flow, access model and deployment review.",

        "Make the system's boundaries understandable. Where a task requires professional judgment or clinical review, the workflow should preserve that responsibility rather than presenting an automated result as a final decision.",
      ],
    },

    firstUseCase: {
      title: "Start with a clearly bounded workflow",

      paragraphs: [
        "Bring the target users, workflow, approved information sources and the operational problem you want to address.",

        "A useful first scope identifies what the system can do, what it must not do and where qualified review remains part of the process.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The workflow",
          description:
            "Describe the operational or information task the system should support.",
        },
        {
          title: "The users",
          description:
            "Identify the staff, administrators or other authorized users involved.",
        },
        {
          title: "Approved sources",
          description:
            "Identify the documents, policies or systems that can provide the required information.",
        },
        {
          title: "Review requirements",
          description:
            "Describe where qualified staff must review, approve or interpret the result.",
        },
      ],
    },

    faqs: [
      {
        question: "Can AI be used with healthcare information?",
        answer:
          "The information source, access requirements, data flow and intended use need to be reviewed before determining an appropriate application.",
      },
      {
        question: "Can you build a healthcare chatbot?",
        answer:
          "A defined healthcare information or operational chatbot can be scoped around approved content and user requirements. Clinical or diagnostic capabilities require separate validation and appropriate oversight.",
      },
      {
        question: "Can the system handle sensitive information?",
        answer:
          "Only after the relevant data handling, access, provider and deployment requirements have been reviewed for the intended use.",
      },
      {
        question: "Can healthcare staff remain in control?",
        answer:
          "Yes. Approval and review points can be designed into the workflow so that defined decisions remain with the responsible staff.",
      },
    ],

    cta: {
      title: "Ready to Discuss healthcare workflow?",
      description:
        "Describe the task, information involved and result you need. Start with a non-sensitive project overview.",
      label: "Discuss your healthcare workflow",
      href: "/contact/?topic=INDHEALTHCARE",
    },

     heroVideo:
    "https://www.pexels.com/download/video/7195663/",

  heroImage:
    "/assets/industries/healthcare/hero.webp",
  },

  // =========================================================
  // FINANCE
  // =========================================================

  finance: {
    slug: "finance",
    name: "Finance",
    eyebrow: "Industries / Finance",

    title:
      "Connect financial information and repetitive workflows with appropriate controls",

    intro:
      "Financial teams work across structured records, documents, customer information and operational processes. Mentoroid can assess AI and software applications that help organise defined workflows while keeping access, validation and human review clear.",

   theme: {
      accent: "#0B4D43",
      accentSoft: "#DDE9E5",
      sectionBg: "#EEF4F1",
      sectionBgAlt: "#E4EFEB",
      darkBg: "#19332F",
      darkAccent: "#78B0A7",
    },

    opening: {
  title:
    "Turn financial workflows smarter, clearer and safer.",

  intro:
    "Start with one workflow where better access to information or controlled automation can make the biggest difference.",

  points: [
    {
      title: "Make Information Accessible",
      description:
        "Connect financial documents, policies, reports and internal knowledge in one useful workflow.",
    },
    {
      title: "Automate Repetitive Work",
      description:
        "Extract, classify, summarise and route information across document-heavy processes.",
    },
    {
      title: "Keep Review In The Loop",
      description:
        "Give teams visibility and control over important decisions, actions and escalations.",
    },
  ],
},

    whereWeHelp: {
  title: "Where AI can support financial workflows",
  intro:
    "Financial applications need a clear distinction between retrieving information, generating content and taking consequential actions.",
  items: [
    {
      title: "Financial knowledge",
      description:
        "Help authorized teams retrieve information from selected internal documents, policies and business knowledge.",
        image: "/assets/industries/finance/financial-knowledge.webp",
    },
    {
      title: "Document intelligence",
      description:
        "Extract defined information from financial documents and surface exceptions for review.",
        image: "/assets/industries/finance/document-intelligence.webp",
    },
    {
      title: "Customer workflows",
      description:
        "Organize recurring customer enquiries using approved information, business rules and escalation paths.",
        image: "/assets/industries/finance/customer-workflows.webp",
    }
  ]
},

    system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "Financial applications should distinguish between information retrieval, generated output and actions that require authorization.",

  steps: [
    {
      label: "01",
      title: "Identify the source",
      description:
        "Determine which document, database or business system is authoritative for each required piece of information.",
      image:
        "https://images.pexels.com/photos/7567536/pexels-photo-7567536.jpeg",
    },
    {
      label: "02",
      title: "Retrieve and structure",
      description:
        "Extract or retrieve relevant information and structure it around the defined financial workflow.",
      image:
        "https://images.pexels.com/photos/6120172/pexels-photo-6120172.jpeg",
    },
    {
      label: "03",
      title: "Validate the result",
      description:
        "Check the output against defined rules, expected fields and appropriate review criteria.",
      image:
        "https://images.pexels.com/photos/7693158/pexels-photo-7693158.jpeg",
    },
    {
      label: "04",
      title: "Approve the action",
      description:
        "Keep consequential actions within explicit permissions and approval requirements.",
      image:
        "https://images.pexels.com/photos/5750232/pexels-photo-5750232.jpeg",
    },
  ],
},

   applications: {
  title: "Applications worth exploring",

  items: [
    {
      title: "Financial knowledge assistants",
      description:
        "Help authorized teams retrieve information from selected internal documents, policies and business knowledge.",
      image:
        "https://images.pexels.com/photos/33175656/pexels-photo-33175656.jpeg",
    },
    {
      title: "Document workflows",
      description:
        "Extract defined information from financial documents and present results or exceptions for review.",
      image:
        "https://images.pexels.com/photos/7868970/pexels-photo-7868970.jpeg",
    },
    {
      title: "Customer workflows",
      description:
        "Organise recurring customer enquiries and route cases according to approved information and business rules.",
      image:
        "https://images.pexels.com/photos/5833873/pexels-photo-5833873.jpeg",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Source of truth",
          description:
            "Each important piece of information has an identified authoritative source.",
        },
        {
          title: "Controlled access",
          description:
            "Sensitive financial information is available only through defined permissions and workflows.",
        },
        {
          title: "Reviewable output",
          description:
            "Generated or extracted information can be checked before it affects a customer or financial process.",
        },
        {
          title: "Traceable decisions",
          description:
            "Important actions have clear ownership, authorization and review requirements.",
        },
      ],
    },
//     project: {
//   name: "FinTech",
//   description:
//     "Mentoroid's finance-focused work explores AI-powered systems for financial data, intelligent automation, predictive workflows and decision-support applications.",
//   note:
//     "The project listing does not establish financial performance, investment outcomes or regulatory compliance. Such claims require appropriate evidence and domain-specific validation.",
//   href: "/work/fintech/",
//   image: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=2400&q=85",
//   tags: ["Finance", "AI / ML", "Automation"],
// },

    model: {
      title: "Make controls part of the workflow",

      paragraphs: [
        "Identify the authoritative source for each piece of information and define how it is updated. The system should distinguish between retrieved information, generated text and actions that require authorization.",

        "For sensitive or consequential workflows, preserve the information needed for review and investigation. Automation should make responsibility clearer rather than hiding the decision process.",
      ],
    },

    firstUseCase: {
      title: "Choose one information-heavy process",

      paragraphs: [
        "Bring the workflow, systems involved, sample non-sensitive information and the people responsible for reviewing the result.",

        "A useful first scope defines the source of truth, expected output, access requirements and evaluation criteria before broader automation is considered.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The financial task",
          description:
            "Describe the recurring information or operational process you want to improve.",
        },
        {
          title: "Source systems",
          description:
            "Identify the documents, databases, CRM or other systems involved.",
        },
        {
          title: "Access requirements",
          description:
            "Describe which users or teams should be able to access the information.",
        },
        {
          title: "Review process",
          description:
            "Identify who validates the result and approves any consequential action.",
        },
      ],
    },

    faqs: [
      {
        question: "Can AI work with financial documents?",
        answer:
          "A document workflow can be assessed around defined fields, authorized sources and review requirements. The appropriate approach depends on the document types and intended use.",
      },
      {
        question: "Can AI make financial decisions?",
        answer:
          "Decision-making requirements need a separate scope and appropriate review. The general AI and automation offer should not imply validated financial decision capability.",
      },
      {
        question: "Can internal financial information be used?",
        answer:
          "Only after the information sources, permissions, data flow and handling requirements have been reviewed for the intended application.",
      },
      {
        question: "Where should a finance team start?",
        answer:
          "Choose one recurring process involving clear information, an accountable owner and an output that can be evaluated.",
      },
    ],

    cta: {
      title: "Ready to Discuss finance workflow?",
      description:
        "Describe the task, systems involved and result you need. Start with a non-sensitive project overview.",
      label: "Start your finance workflow",
      href: "/contact/?topic=INDFINANCE",
    },

     heroVideo:
    "https://www.pexels.com/download/video/38725025/",

  heroImage:
    "/assets/industries/finance/hero.webp",
  },

  // =========================================================
  // SMES
  // =========================================================

  smes: {
    slug: "smes",
    name: "SMEs",
    eyebrow: "Industries / SMEs",

    title:
      "Practical AI and software systems for the workflows your business already runs",

    intro:
      "Small and medium-sized businesses often have established tools but still depend on repetitive manual work. Mentoroid can assess focused AI, automation and software applications around the systems and processes already in use.",

  theme: {
      accent: "#8A6845",
      accentSoft: "#F0E9E1",
      sectionBg: "#F7F3EE",
      sectionBgAlt: "#EEE6DC",
      darkBg: "#3A3027",
      darkAccent: "#C5A681",
    },

    opening: {
  title:
    "Turn everyday business work simpler.",

  intro:
    "You don't need to transform everything at once. Start where a focused improvement can save time or improve customer experience.",

  points: [
    {
      title: "Improve Customer Enquiries",
      description:
        "Respond faster with better access to products, services and business information.",
    },
    {
      title: "Streamline Lead Workflows",
      description:
        "Capture, qualify and route opportunities with less manual effort.",
    },
    {
      title: "Automate Business Tasks",
      description:
        "Connect repetitive processes across the tools your team already uses.",
    },
  ],
},

   whereWeHelp: {
  title: "Where AI can make everyday work easier",
  intro:
    "For smaller businesses, useful AI is often focused on repetitive work rather than replacing the systems the business already relies on.",
  items: [
    {
      title: "Customer enquiries",
      description:
        "Organize recurring questions and route requests to the appropriate person or workflow.",
        image: "/assets/industries/smes/customer-enquiries.webp"
    },
    {
      title: "Lead workflows",
      description:
        "Collect, organize and qualify incoming enquiries using defined business rules.",
        image: "/assets/industries/smes/lead-workflows.webp"
    },
    {
      title: "Business automation",
      description:
        "Connect repetitive administrative tasks across existing tools and business processes.",
        image: "/assets/industries/smes/business-automation.webp"
    }
  ]
},

   system: {
  title: "Turning Industry Challenges Into Intelligent Business Solutions",

  intro:
    "A practical automation layer should work with the tools and processes the business already depends on.",

  steps: [
    {
      label: "01",
      title: "Map the workflow",
      description:
        "Identify the repetitive task, people involved, systems used and approvals required.",
      image:
        "https://images.pexels.com/photos/7818106/pexels-photo-7818106.jpeg",
    },
    {
      label: "02",
      title: "Connect the tools",
      description:
        "Identify the APIs, forms, spreadsheets, communication tools or software involved.",
      image:
        "https://images.pexels.com/photos/5717767/pexels-photo-5717767.jpeg",
    },
    {
      label: "03",
      title: "Automate the routine",
      description:
        "Use AI, rules or software automation to reduce repetitive manual work within the defined scope.",
      image:
        "https://images.pexels.com/photos/7654592/pexels-photo-7654592.jpeg",
    },
    {
      label: "04",
      title: "Keep exceptions visible",
      description:
        "Route unusual cases and important decisions to the responsible person rather than hiding them inside automation.",
      image:
        "https://images.pexels.com/photos/7563557/pexels-photo-7563557.jpeg",
    },
  ],
},

  applications: {
  title: "Applications worth assessing",

  items: [
    {
      title: "Customer enquiries",
      description:
        "Organise recurring customer questions and route requests to the appropriate person or workflow.",
      image:
        "https://images.pexels.com/photos/7710155/pexels-photo-7710155.jpeg",
    },
    {
      title: "Lead workflows",
      description:
        "Collect, organise and qualify incoming enquiries using defined business rules.",
      image:
        "https://images.pexels.com/photos/7563614/pexels-photo-7563614.jpeg",
    },
    {
      title: "Business automation",
      description:
        "Connect repetitive administrative tasks across existing tools and business processes.",
      image:
        "https://images.pexels.com/photos/7180917/pexels-photo-7180917.jpeg",
    },
  ],
},

    goodLooksLike: {
      title: "What good looks like",

      items: [
        {
          title: "Simple first scope",
          description:
            "The project starts with one defined workflow instead of attempting to automate the whole business.",
        },
        {
          title: "Existing tools remain useful",
          description:
            "Automation works with the systems the team already understands where practical.",
        },
        {
          title: "Clear ownership",
          description:
            "People know which outputs they are responsible for reviewing or approving.",
        },
        {
          title: "Measurable improvement",
          description:
            "The team can evaluate whether the workflow is actually reducing repetitive work or improving the process.",
        },
      ],
    },

    model: {
      title: "Work with the systems already in place",

      paragraphs: [
        "Review the tools, spreadsheets, forms, communication channels and business rules currently used by the team. The goal is to identify a useful automation layer rather than introduce technology without a defined purpose.",

        "Keep important approvals and business decisions with the responsible people. The system should make routine work easier while keeping exceptions visible.",
      ],
    },

    firstUseCase: {
      title: "Choose one workflow to improve first",

      paragraphs: [
        "Bring a simple description of the process, the tools currently involved and the repetitive work your team wants to reduce.",

        "A useful first scope identifies the input, output, owner and success criteria. From there, the workflow can be assessed for AI, automation or custom software opportunities.",
      ],
    },

    whatToBring: {
      title: "What to bring",

      items: [
        {
          title: "The repetitive task",
          description:
            "Describe the work your team performs repeatedly and where it currently takes time.",
        },
        {
          title: "Existing tools",
          description:
            "Identify the software, spreadsheets, forms or communication channels involved.",
        },
        {
          title: "Business rules",
          description:
            "Share the rules or conditions the team uses when handling the workflow.",
        },
        {
          title: "Desired outcome",
          description:
            "Explain what would make the workflow meaningfully easier or more efficient to operate.",
        },
      ],
    },

    faqs: [
      {
        question: "Does our business need a large AI system?",
        answer:
          "Not necessarily. A focused workflow or software feature can be a more appropriate starting point than a broad AI platform.",
      },
      {
        question: "Can you connect our existing tools?",
        answer:
          "The available integrations, APIs, permissions and workflow requirements can be reviewed to determine what can be connected.",
      },
      {
        question: "Can AI automate our customer enquiries?",
        answer:
          "A defined enquiry workflow can be assessed around approved information, business rules and escalation requirements.",
      },
      {
        question: "Where should a small business start?",
        answer:
          "Choose one repetitive process with clear inputs, an owner and an output that can be evaluated.",
      },
    ],

    cta: {
      title: "Ready to Discuss business workflow?",
      description:
        "Describe the task, systems involved and result you need. Start with a non-sensitive project overview.",
      label: "Start your business workflow",
      href: "/contact/?topic=INDSME",
    },

     heroVideo:
    "https://www.pexels.com/download/video/7655501/",

  heroImage:
    "/assets/industries/smes/hero.webp",
  },
};