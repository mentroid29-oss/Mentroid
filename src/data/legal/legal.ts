
export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalPageData = {
  title: string;
  description: string;
  updated: string;
  email: string;
  sections: LegalSection[];
};

export const legalPages: Record<string, LegalPageData> = {
  terms: {
    title: "Terms & Conditions",
    description:
      "The terms that guide your use of Mentroid's website and services.",
    updated: "14 December 2026",
    email: "mentroid@mentroid.co.in",
    sections: [
      {
        id: "our-services",
        title: "Our services",
        paragraphs: [
          "We build AI chatbots, machine learning models, automation, web and app products and related services. A written proposal sets the scope, timeline, price and support for each project and prevails over these terms if they conflict.",
        ],
      },
      {
        id: "quotes-and-payment",
        title: "Quotes and payment",
        bullets: [
          "Prices shown on the website are indicative. The final price, taxes, payment milestones and refunds are as stated in your proposal.",
          "Third-party costs (such as AI usage, WhatsApp, hosting or payment fees) are extra unless the proposal includes them.",
        ],
      },
      {
        id: "your-responsibilities",
        title: "Your responsibilities",
        bullets: [
          "Give accurate information and timely feedback.",
          "Share only content and data you have the right to use.",
          "Do not use our work or website for unlawful, deceptive, harmful or spam activity.",
        ],
      },
      {
        id: "ownership",
        title: "Ownership",
        bullets: [
          "You keep your data and content. Ownership of deliverables passes as set out in your proposal, after full payment.",
          "We keep our pre-existing tools, code and know-how. Third-party and open-source parts remain under their own licences.",
        ],
      },
      {
        id: "ai-output",
        title: "AI output",
        paragraphs: [
          "AI systems can be wrong, incomplete or biased. Check outputs before relying on them, especially for medical, legal, financial or safety decisions. Our demonstration projects are not professional advice.",
        ],
      },
      {
        id: "third-party-services",
        title: "Third-party services",
        paragraphs: [
          "Services we integrate or link to have their own terms. We are not responsible for their outages or changes.",
        ],
      },
      {
        id: "liability",
        title: "Liability",
        paragraphs: [
          "To the extent the law allows, we are not liable for indirect or consequential loss, and our total liability for a project is limited to the fees you paid us for it.",
        ],
      },
      {
        id: "ending-a-project",
        title: "Ending a project",
        paragraphs: [
          "Either side may end a project as the proposal provides. You pay for work done up to that date.",
        ],
      },
      {
        id: "law-and-disputes",
        title: "Law and disputes",
        paragraphs: [
          "Indian law applies. We will first try to settle disputes in good faith; otherwise the courts at Sehore, Madhya Pradesh have jurisdiction, subject to any rights the law gives you.",
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    description:
      "How we collect, use and protect personal data when you interact with Mentroid.",
    updated: "14 December 2026",
    email: "mentroid@mentroid.co.in",
    sections: [
      {
        id: "information-we-collect",
        title: "Information we collect",
        bullets: [
          "Contact form: your name, email address, subject and message.",
          "Quote form: your name, email, mobile number, role, location, problem statement and expected solution.",
          "Project data: material you give us to build or train a chatbot or model.",
          "Technical data: IP address, browser and device details and logs that hosting or analytics tools may record.",
        ],
      },
      {
        id: "how-we-use-it",
        title: "How we use it",
        bullets: [
          "To reply to you, prepare quotes and deliver and support your project.",
          "To keep the website and our services secure and working.",
          "To meet legal, tax and accounting duties. We do not sell personal data.",
        ],
      },
      {
        id: "consent",
        title: "Consent",
        paragraphs: [
          "By sending a form, you agree to our using those details to respond. You may withdraw consent at any time by emailing us; this does not affect earlier use.",
        ],
      },
      {
        id: "client-project-data",
        title: "Client project data",
        bullets: [
          "When we process your customers’ data for your project, we act on your instructions, and you are responsible for having permission to share it.",
          "We do not use one client’s data to train models for another without written permission.",
        ],
      },
      {
        id: "sharing",
        title: "Sharing",
        paragraphs: [
          "We share data only with service providers we need (such as hosting, email, AI model, messaging and payment providers), or when the law requires it. Some may process data outside India.",
        ],
      },
      {
        id: "retention",
        title: "Retention",
        paragraphs: [
          "We keep data only as long as needed for the purpose above or as the law requires, then delete or anonymise it.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        paragraphs: [
          "You may ask to access, correct or erase your data, nominate someone to act for you, or raise a grievance. Email mentroid@mentroid.co.in. If we do not resolve it, you may approach the Data Protection Board of India once that remedy is available under the law.",
        ],
      },
      {
        id: "children",
        title: "Children",
        paragraphs: [
          "If you are under 18, please use our services only through a parent or guardian, whose verifiable consent we will need.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: [
          "We will post updates on this page and change the date above.",
        ],
      },
    ],
  },

  security: {
    title: "Security",
    description:
      "How Mentroid approaches the security of our website and client projects, and how to report a problem.",
    updated: "14 December 2026",
    email: "mentroid@mentroid.co.in",
    sections: [
      {
        id: "our-practices",
        title: "Our practices",
        bullets: [
          "Give project access only to people who need it, and remove it when their work ends.",
          "Use HTTPS for data sent to and from our website.",
          "Keep passwords and API keys out of public code.",
          "Collect only the data a project needs.",
          "Review software dependencies and apply important updates.",
        ],
      },
      {
        id: "your-part",
        title: "Your part",
        paragraphs: [
          "Use strong passwords and multi-factor authentication on accounts you share with us, share credentials through a secure method, and revoke access after handover.",
        ],
      },
      {
        id: "report-a-vulnerability",
        title: "Report a vulnerability",
        bullets: [
          "Email mentroid@mentroid.co.in with the subject “Security report”, the affected page and steps to reproduce.",
          "Do not access other people’s data, disrupt services or publish the issue before we have had a reasonable chance to fix it.",
          "If you act in good faith within these rules, we will not take legal action against you for the research.",
        ],
      },
      {
        id: "incidents",
        title: "Incidents",
        paragraphs: [
          "If a security incident affects your data, we will investigate, act to contain it, and notify those affected and the authorities as the law requires.",
        ],
      },
      {
        id: "limits",
        title: "Limits",
        paragraphs: [
          "No system is completely secure, so we cannot guarantee absolute security.",
        ],
      },
    ],
  },
};
