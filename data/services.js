export const services = [
  {
    id: "saas-web",
    title: "SaaS & Web Applications",
    shortDesc:
      "Fast, responsive Next.js App Router interfaces backed by clean component systems and Server Actions.",
    desc: "Engineering modern, high-performance web applications and SaaS interfaces using Next.js App Router, React, TypeScript, TanStack Query/Table, and accessible component systems.",
    points: ["Next.js App Router & SSR", "Design Systems & shadcn/ui", "Core Web Vitals Focus"],
    details: [
      "Next.js App Router & Server Actions architecture",
      "SaaS dashboard UI with TanStack Table & Recharts",
      "React Hook Form + shared Zod schema validation",
      "Reusable shadcn/ui & Tailwind CSS component systems",
      "Server state & caching with TanStack Query",
      "Responsive layouts & subtle Framer Motion choreography",
      "SEO metadata, structured schema & dynamic OG cards",
      "End-to-end TypeScript type safety",
    ],
  },
  {
    id: "backend-systems",
    title: "Scalable Backend Systems",
    shortDesc:
      "Modular TypeScript APIs with multi-tenant isolation, RBAC, PostgreSQL, Drizzle ORM, and Redis.",
    desc: "Architecting reliable REST APIs, multi-tenant SaaS backends, and production infrastructure using TypeScript (Node.js, Express.js, NestJS), PostgreSQL, Drizzle ORM, Redis, and Docker.",
    points: ["NestJS & Express TS APIs", "PostgreSQL & Drizzle ORM", "Multi-Tenant & RBAC Auth"],
    details: [
      "TypeScript (Node.js, Express.js, NestJS) modular APIs",
      "Multi-tenant architecture with workspace isolation",
      "PostgreSQL schema design, indexing & migrations",
      "Drizzle ORM type-safe queries & transactions",
      "MongoDB document modeling & driver integration",
      "JWT, refresh token rotation & RBAC authorization",
      "Zod request validation & centralized error envelopes",
      "Redis caching, rate limiting & background queues",
      "Docker Compose, Nginx reverse proxy & GitHub Actions CI/CD",
      "Automated unit & API testing with Vitest & Supertest",
    ],
  },
  {
    id: "applied-ai",
    title: "Applied AI Systems",
    shortDesc:
      "Production LLM features, pgvector RAG pipelines, and tool-calling LangGraph agents inside web apps.",
    desc: "Integrating Large Language Models (LLMs), LangChain, LangGraph, RAG systems, and pgvector semantic search directly into full-stack TypeScript applications.",
    points: ["LangChain & LangGraph", "RAG & pgvector Search", "Streaming & Tool Calling"],
    details: [
      "LLM API integration with provider fallbacks & guardrails",
      "LangChain chains & LangGraph stateful agent workflows",
      "Production RAG pipelines over uploaded documents",
      "Vector search with pgvector, embeddings & hybrid retrieval",
      "Structured JSON outputs & function/tool calling",
      "Multi-agent delegation & safety checks",
      "Token streaming UIs inside Next.js applications",
      "Model Context Protocol (MCP) workflow integration",
    ],
  },
];
