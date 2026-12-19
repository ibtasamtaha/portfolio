import { Type } from "@google/genai";

export const agentTools = [
  {
    name: "get_profile",
    description:
      "Get Ibtasam Taha's verified profile information, engineering pillars, education, timeline, and career availability.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
  {
    name: "verify_capability",
    description:
      "Verify whether Ibtasam Taha has experience with a specific technology, framework, or engineering skill. Explicitly checks exclusions (Python, FastAPI, Prisma ORM).",
    parameters: {
      type: Type.OBJECT,
      properties: {
        capability: {
          type: Type.STRING,
          description:
            'The technology or skill to verify (e.g., "NestJS", "Drizzle ORM", "LangGraph", "Python", "Prisma").',
        },
      },
      required: ["capability"],
    },
  },
  {
    name: "evaluate_job_fit",
    description:
      "Score how well Ibtasam Taha matches a job description or list of required skills. Returns match percentage, matched skills, honest missing skills, and most relevant shipped projects.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        role: {
          type: Type.STRING,
          description: 'Target role title (e.g., "Full Stack Engineer", "Next.js Developer").',
        },
        requiredSkills: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description:
            'List of required technologies/skills extracted from the user message or job description.',
        },
      },
      required: ["requiredSkills"],
    },
  },
  {
    name: "get_projects",
    description:
      "Get Ibtasam Taha's verified projects with summaries, tech stack, categories, live links, repos, and case study slugs.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description:
            'Optional keyword, category, or tech filter (e.g., "SaaS", "Stripe", "AI", "DineSpot"). Leave empty for all projects.',
        },
      },
    },
  },
  {
    name: "open_case_study",
    description:
      "Navigate the visitor directly to a project's full Case Study page (/projects/[slug]). Use when the visitor asks to open or read a specific project case study.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        slug: {
          type: Type.STRING,
          description:
            'Project slug: "flavorai", "dinespot", "rolebix", "raktanex", "sportnest", "artiva", or "skillsphere".',
        },
      },
      required: ["slug"],
    },
  },
  {
    name: "get_contact_info",
    description: "Get Ibtasam Taha's verified email, location, GitHub, and LinkedIn links.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
  {
    name: "navigate_portfolio",
    description:
      "Scroll the visitor to a section of the portfolio or open GitHub. Allowed values: projects, capabilities, journey, process, contact, github.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        target: {
          type: Type.STRING,
          description:
            'Section target: "projects", "capabilities", "journey", "process", "contact", or "github".',
        },
      },
      required: ["target"],
    },
  },
  {
    name: "show_project_card",
    description:
      "Display a rich interactive project preview card inside the chat drawer.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        projectId: {
          type: Type.STRING,
          description:
            'Project id/slug (e.g., "flavorai", "dinespot", "rolebix", "raktanex", "sportnest", "artiva", "skillsphere").',
        },
      },
      required: ["projectId"],
    },
  },
  {
    name: "prepare_contact",
    description:
      "Scroll to the Contact section and prefill the contact form for the visitor (the visitor submits it manually).",
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        email: { type: Type.STRING },
        subject: { type: Type.STRING },
        message: { type: Type.STRING },
      },
    },
  },
  {
    name: "show_contact_cta",
    description:
      "Display quick action buttons (Email, LinkedIn, GitHub) in chat when concluding a hiring or inquiry conversation.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
];
