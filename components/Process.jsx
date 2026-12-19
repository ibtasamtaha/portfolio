"use client";

import { motion } from "framer-motion";
import {
  HiOutlineLightBulb,
  HiOutlineTemplate,
  HiOutlineCode,
  HiOutlineCloudUpload,
} from "react-icons/hi";
import Container from "./Container";
import SpotlightCard from "./SpotlightCard";

const steps = [
  {
    num: "01",
    icon: HiOutlineLightBulb,
    title: "Discover & Architect",
    desc: "Clarify domain boundaries, tenant isolation, API contracts, and system trade-offs before writing code.",
  },
  {
    num: "02",
    icon: HiOutlineTemplate,
    title: "Design & Model Data",
    desc: "Craft clean UI systems alongside normalized PostgreSQL/Drizzle schemas, indexes, and Zod contracts.",
  },
  {
    num: "03",
    icon: HiOutlineCode,
    title: "Build, Test & Integrate AI",
    desc: "Ship typed Next.js + Node/NestJS services, RAG/LangGraph workflows, and automated Vitest/Supertest checks.",
  },
  {
    num: "04",
    icon: HiOutlineCloudUpload,
    title: "Deploy & Optimize",
    desc: "Containerize with Docker Compose, wire CI/CD via GitHub Actions, tune caching, and monitor production.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-20 md:py-24">
      <Container>
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow mb-3">04 // Process</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            How I <span className="text-gradient">Build Software</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            A pragmatic, engineering-first workflow from requirement scoping to containerized
            deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                      <step.icon size={20} />
                    </div>
                    <span className="font-mono text-xs font-medium text-zinc-600">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {step.desc}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
