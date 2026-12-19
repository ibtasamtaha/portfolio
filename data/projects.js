export const projects = [
  {
    id: "flavorai",
    slug: "flavorai",
    name: "FlavorAI",
    title: "FlavorAI",
    badge: "AI Recipe & Meal-Planning Platform",
    category: "AI",
    featured: true,
    year: "2026",
    team: "Collaborative · 4-Member Team",
    teamLabel: "Team of 4",
    summary:
      "Collaborative AI recipe, pantry, meal-planning, and smart grocery platform built by a 4-member team with Next.js 16, TypeScript, Express, MongoDB, Groq AI, and 488 Vitest tests.",
    description:
      "A collaborative 4-member team project turning pantry ingredients into weekly meal plans, smart shopping lists, food photo nutrition estimates, and community recipes.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Groq AI",
      "Zod",
      "Recharts",
      "Docker",
      "Vitest",
    ],
    github: "https://github.com/mehedihasan3000/flavor-ai",
    live: "https://flavor-ai-frontend.vercel.app/",
    image: "/projects/flavorai.jpg",
    role: "Full Stack Contributor (4-Member Team)",
    overview:
      "FlavorAI is a collaborative full-stack AI culinary platform built by a 4-member team with separate Next.js 16 frontend and Express/TypeScript API services, backed by MongoDB, Groq AI inference, ImgBB uploads, Docker Compose, and 488 automated tests (389 backend + 99 frontend).",
    caseStudy: {
      role: "Full Stack Contributor — Collaborative 4-Member Team (30 commits across backend & frontend)",
      overview:
        "Built together by a 4-member team, FlavorAI helps users turn existing kitchen ingredients into full weekly meal plans, smart pantry-subtracted shopping lists, AI food photo nutrition estimates, and community-rated recipes.",
      problem:
        "Home cooks waste food, buy duplicate groceries, and struggle to turn random fridge ingredients into balanced weekly meal plans matched to their dietary rules.",
      solution:
        "Our team engineered a modular Next.js 16 + Express TypeScript platform combining Groq AI generation, pantry-aware meal planning, smart grocery math (auto-subtracting stock), and an RBAC admin analytics overview.",
      myContributions: [
        "Smart Grocery System: Contributed backend models, math/aggregation service, API routes, interactive checklist UI, and automated test suites.",
        "Admin Overview Analytics: Built GET /admin/overview with RBAC (requireAdmin), Zod schemas, zero-filled UTC day aggregations, KPI cards, Recharts trend charts, top tables, and activity feeds.",
        "AI Recipe Engine & Search: Contributed Groq AI generation service, pantry matching, ImgBB upload integration, rate limiting, recipe CRUD, JWT auth bridge, and paginated search/filters.",
        "Home Experience & Motion: Built the upgraded landing page with an auto-sliding hero recipe carousel, pantry quick input, ingredient marquee, community filter tabs, FAQ accordion, SEO metadata, and SSR-safe reveal animations.",
      ],
      frontend: [
        "Next.js 16 App Router & React 19 (TypeScript)",
        "Tailwind CSS v4 & Motion animations",
        "Recharts Admin Analytics & KPI Dashboards",
        "Smart Grocery Checklist & Pantry Quick Input",
        "Vitest + Testing Library (99 passing tests)",
      ],
      backend: [
        "Express 4 + TypeScript Modular REST API",
        "MongoDB & Mongoose (9 domain models + index sync)",
        "Groq AI Service, Pantry Matching & Rate Limiting",
        "JWT Auth Bridge, RBAC, Helmet, CORS & Zod Validation",
        "Docker Compose & Vitest + Supertest (389 passing tests)",
      ],
      features: [
        "AI Recipe Generation from Fridge/Pantry Ingredients",
        "Kitchen-Aware AI Chat Assistant & Food Photo Nutrition Analyzer",
        "Weekly Meal Plan Generator, Single-Meal Swap & Optimization",
        "Smart Shopping Lists (Aggregates & Subtracts Existing Pantry Stock)",
        "Admin Overview Analytics with Recharts Trends & AI Health KPIs",
        "Community Recipes with Drafts, 1–5 Star Ratings, Comments & Taste Match",
      ],
      architecture: [
        { label: "Next.js 16 UI", detail: "App Router · Recharts · Motion" },
        { label: "JWT & RBAC", detail: "Shared Auth · Rate Limiting" },
        { label: "Express TS API", detail: "Zod · Grocery · Admin · AI" },
        { label: "MongoDB + Groq AI", detail: "Mongoose · ImgBB · Docker" },
      ],
      highlight:
        "Verified production-quality engineering across 488 passing automated tests (389 backend + 99 frontend), strict TypeScript checking, zero-warning linting, and Docker Compose orchestration.",
    },
  },
  {
    id: "dinespot",
    slug: "dinespot",
    name: "DineSpot",
    title: "DineSpot",
    badge: "Full-Stack TypeScript Platform",
    category: "Full Stack",
    featured: false,
    year: "2025",
    summary:
      "Restaurant discovery and reservation platform with 3-tier RBAC dashboards, approval workflows, and end-to-end TypeScript APIs.",
    description:
      "A comprehensive full-stack restaurant discovery and reservation platform featuring role-based dashboards, authentication, REST APIs, and complete data management.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    github: "https://github.com/ibtasamtaha/DineSpot-client",
    githubBackend: "https://github.com/ibtasamtaha/DineSpot-server",
    live: "https://dine-spot-client-chi.vercel.app",
    image: "/projects/dinespot.png",
    role: "Full Stack Software Engineer",
    overview:
      "DineSpot is a production-grade restaurant discovery and reservation platform built using TypeScript across both frontend and backend architectures.",
    caseStudy: {
      role: "Full Stack Software Engineer (Frontend, Backend & Database Architecture)",
      overview:
        "DineSpot is a production-grade restaurant discovery and reservation platform engineered end-to-end in TypeScript with separate client and API services.",
      problem:
        "Small and mid-sized restaurants needed a unified flow for diners to reserve tables, owners to manage availability, and admins to verify listings without fragmented tools.",
      solution:
        "Designed a role-isolated architecture (Customer, Restaurant Owner, Admin) with session-verified Express APIs, strict request validation, and approval-gated publishing.",
      frontend: [
        "Next.js App Router & React",
        "TypeScript & Tailwind CSS",
        "HeroUI & Framer Motion",
        "Better Auth Session Management",
        "Customer, Owner & Admin Dashboards",
      ],
      backend: [
        "Node.js & Express.js REST API",
        "TypeScript & Schema Validation",
        "MongoDB Native Driver Integration",
        "Session-Token Verification & RBAC Middleware",
      ],
      features: [
        "Role-based Access Control (Customer, Owner, Admin)",
        "Restaurant CRUD, Search & Admin Approval Workflows",
        "Reservation Lifecycle & Status Transitions",
        "Review System with Integrity Validation",
        "User Management with Block/Unblock Controls",
      ],
      architecture: [
        { label: "Next.js Client", detail: "App Router · Role UI" },
        { label: "Better Auth", detail: "Session Verification" },
        { label: "Express TS API", detail: "RBAC · Validation" },
        { label: "MongoDB", detail: "Users · Listings · Bookings" },
      ],
      highlight:
        "Demonstrates complete frontend-to-backend TypeScript integration with authorization middleware, request validation, and modular service boundaries.",
    },
  },
  {
    id: "rolebix",
    slug: "rolebix",
    name: "Rolebix",
    title: "Rolebix",
    badge: "Career Marketplace SaaS",
    category: "SaaS",
    featured: false,
    year: "2025",
    summary:
      "Multi-role career marketplace connecting job seekers, recruiters, and admins with Stripe-powered monetization.",
    description:
      "A modern full-stack, role-based career marketplace where job seekers discover opportunities, recruiters manage listings, and admins moderate payments.",
    tech: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    github: "https://github.com/ibtasamtaha/Rolebix-client-side",
    githubBackend: "https://github.com/ibtasamtaha/Rolebix-server-side",
    live: "https://rolebix-client-side.vercel.app/",
    image: "/projects/rolebix.png",
    role: "Full Stack Software Engineer",
    overview:
      "Rolebix connects job seekers with recruiters through role-tailored dashboards and secure Stripe monetization.",
    caseStudy: {
      role: "Full Stack Software Engineer",
      overview:
        "Rolebix is a role-based hiring marketplace where candidates track applications, recruiters publish and filter listings, and admins moderate quality and billing.",
      problem:
        "Job boards often lack clean separation between recruiter workflows, candidate application tracking, and payment-verified job moderation.",
      solution:
        "Built dedicated role-gated dashboards integrated with Stripe checkout verification and structured listing approval states.",
      frontend: [
        "Next.js App Router",
        "Tailwind CSS & Framer Motion",
        "Role-Tailored Dashboards",
        "Search & Application Tracker",
      ],
      backend: [
        "Node.js & Express.js API",
        "MongoDB Data Modeling",
        "Better Auth Sessions",
        "Stripe Payment Verification",
      ],
      features: [
        "Job Posting & Application Tracker",
        "Recruiter Candidate Dashboard",
        "Admin Listing Moderation",
        "Stripe Payment Gateway Integration",
      ],
      architecture: [
        { label: "Next.js App", detail: "Candidate · Recruiter · Admin" },
        { label: "Auth Layer", detail: "Better Auth · RBAC" },
        { label: "Express API", detail: "Jobs · Applications" },
        { label: "MongoDB + Stripe", detail: "Persistence · Billing" },
      ],
      highlight:
        "Combines role-based access control with automated Stripe transaction verification for marketplace moderation.",
    },
  },
  {
    id: "raktanex",
    slug: "raktanex",
    name: "RaktaNex",
    title: "RaktaNex",
    badge: "Blood Donation Platform",
    category: "Full Stack",
    featured: false,
    year: "2025",
    summary:
      "Emergency blood donation network with location-based donor lookup, volunteer coordination, and Stripe fundraising.",
    description:
      "A full-stack blood donation platform connecting donors, volunteers, and administrators to streamline blood request fulfillment and fundraising.",
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "Stripe",
      "Better Auth",
    ],
    github: "https://github.com/ibtasamtaha/raktanex-client",
    githubBackend: "https://github.com/ibtasamtaha/raktanex-server",
    live: "https://raktanex-client.vercel.app/",
    image: "/projects/raktanex.png",
    role: "Full Stack Software Engineer",
    overview:
      "RaktaNex streamlines emergency blood requests and connects volunteers with local blood donors.",
    caseStudy: {
      role: "Full Stack Software Engineer",
      overview:
        "A community healthcare platform built to accelerate emergency blood requests through fast filtering by blood group and region.",
      problem:
        "Urgent blood requests are commonly scattered across social media feeds with no reliable tracking or location filtering.",
      solution:
        "Centralized request statuses, location-based donor discovery, and transparent fundraising campaigns in one responsive web app.",
      frontend: [
        "Next.js & React",
        "Tailwind CSS",
        "Location-Based Donor Search UI",
        "Campaign & Request Dashboards",
      ],
      backend: [
        "Node.js & Express.js REST API",
        "MongoDB Geospatial Filtering",
        "Better Auth & Role Guards",
        "Stripe Donation Flows",
      ],
      features: [
        "Blood Donor Search by Blood Group & Location",
        "Emergency Request Fulfillment Tracking",
        "Volunteer & Admin Moderation",
        "Stripe Fundraising Campaigns",
      ],
      architecture: [
        { label: "Next.js UI", detail: "Search · Request Forms" },
        { label: "Auth Guard", detail: "Donor · Volunteer · Admin" },
        { label: "Express API", detail: "Matching · Status API" },
        { label: "MongoDB + Stripe", detail: "Donors · Campaigns" },
      ],
      highlight:
        "Delivers fast emergency request tracking paired with location-aware donor matching and transparent fundraising.",
    },
  },
  {
    id: "sportnest",
    slug: "sportnest",
    name: "SportNest",
    title: "SportNest",
    badge: "Venue Booking Platform",
    category: "SaaS",
    featured: false,
    year: "2025",
    summary:
      "Sports facility reservation app enabling slot discovery for players and venue management for facility owners.",
    description:
      "Full-stack sports facility booking platform where users explore venue time slots and facility owners manage venues.",
    tech: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/ibtasamtaha/sportnest-client",
    githubBackend: "https://github.com/ibtasamtaha/sportnest-server",
    live: "https://sportnest-client-psi.vercel.app/",
    image: "/projects/sportnest.png",
    role: "Full Stack Software Engineer",
    overview:
      "SportNest digitizes turf and sports court reservations with structured time-slot availability.",
    caseStudy: {
      role: "Full Stack Software Engineer",
      overview:
        "A booking platform designed to replace manual phone reservations for local sports venues.",
      problem:
        "Players struggled to check real-time court availability while venue owners handled double-booking risks manually.",
      solution:
        "Structured slot-based booking workflows with owner venue management and reservation status visibility.",
      frontend: ["Next.js", "Tailwind CSS", "Slot Selector UI"],
      backend: ["Node.js & Express API", "MongoDB", "Booking Validation"],
      features: [
        "Venue Discovery & Filtering",
        "Time-Slot Booking Workflows",
        "Owner Venue & Schedule Management",
      ],
      architecture: [
        { label: "Next.js Client", detail: "Venues · Slot Picker" },
        { label: "Express API", detail: "Availability · Booking" },
        { label: "MongoDB", detail: "Venues · Slots · Orders" },
      ],
      highlight:
        "Clean booking domain model built for fast slot lookup and straightforward venue owner operations.",
    },
  },
  {
    id: "artiva",
    slug: "artiva",
    name: "Artiva AI",
    title: "Artiva AI",
    badge: "AI Art Generation UI",
    category: "AI",
    featured: false,
    year: "2024",
    summary:
      "AI-powered image generation interface featuring prompt workflows, gallery curation, and fluid motion design.",
    description:
      "AI-powered Art Generation platform featuring clean prompt processing UI and high-end gallery display.",
    tech: ["Next.js", "React", "AI Integration", "Framer Motion"],
    github: "https://github.com/ibtasamtaha/artiva-art-gallery",
    live: "https://artiva-ai.vercel.app/",
    image: "/projects/artiva.png",
    role: "Frontend & AI Integration Engineer",
    overview:
      "Artiva AI delivers a focused creative workflow for turning text prompts into curated gallery visuals.",
    caseStudy: {
      role: "Frontend & AI Integration Engineer",
      overview:
        "An interactive AI generation gallery emphasizing fast feedback loops, prompt clarity, and crisp visual presentation.",
      problem:
        "Generative art tools often overwhelm creators with cluttered controls and sluggish gallery browsing.",
      solution:
        "Paired a minimal prompt composer with responsive gallery grids and Framer Motion transitions.",
      frontend: ["Next.js & React", "Tailwind CSS", "Framer Motion Gallery"],
      backend: ["AI API Integration", "Prompt Request Handling"],
      features: [
        "Clean Prompt Processing Interface",
        "Curated Responsive Art Gallery",
        "Smooth Motion Transitions",
      ],
      architecture: [
        { label: "Prompt UI", detail: "Next.js · Validation" },
        { label: "AI API Layer", detail: "Prompt Processing" },
        { label: "Gallery Grid", detail: "Responsive Showcase" },
      ],
      highlight:
        "Combines generative AI UX with tactile motion and zero-clutter gallery browsing.",
    },
  },
  {
    id: "skillsphere",
    slug: "skillsphere",
    name: "SkillSphere",
    title: "SkillSphere",
    badge: "Learning Management System",
    category: "Full Stack",
    featured: false,
    year: "2024",
    summary:
      "Online LMS featuring course categorization, enrollment tracking, and responsive student dashboards.",
    description:
      "Comprehensive Online Learning Management System with course categorization, enrollment tracking, and student dashboards.",
    tech: ["React", "Better Auth", "Tailwind CSS", "DaisyUI"],
    github: "https://github.com/ibtasamtaha/skill-sphere",
    live: "https://skillsphere-ibtesam.vercel.app/",
    image: "/projects/skillsphere.png",
    role: "Frontend & Auth Engineer",
    overview:
      "SkillSphere organizes structured online learning paths with authentication and progress views.",
    caseStudy: {
      role: "Frontend & Auth Engineer",
      overview:
        "A student-focused learning platform enabling course discovery, quick enrollment, and clean lesson navigation.",
      problem:
        "Self-paced learners needed a distraction-free interface to track enrolled courses and browse categories.",
      solution:
        "Built structured category views, authenticated student dashboards, and consistent responsive components.",
      frontend: ["React", "Tailwind CSS", "DaisyUI", "Student Dashboards"],
      backend: ["Better Auth Session Integration", "Enrollment State"],
      features: [
        "Course Categorization & Discovery",
        "Authenticated Enrollment Tracking",
        "Responsive Student Dashboard",
      ],
      architecture: [
        { label: "React UI", detail: "Catalog · Dashboard" },
        { label: "Better Auth", detail: "Student Sessions" },
        { label: "Course Data", detail: "Categories · Enrollments" },
      ],
      highlight:
        "Focused on accessible navigation and clean learner experience across desktop and mobile.",
    },
  },
];

export const projectCategories = ["All", "Full Stack", "SaaS", "AI"];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug || p.id === slug) || null;
}
