"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { HiArrowRight, HiOutlineCheck, HiOutlineDuplicate } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import Container from "./Container";
import { profile } from "@/data/profile";
import { PUBLIC_LINKS } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_LINKS.EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PUBLIC_LINKS.EMAIL}`;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111113] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] font-medium text-zinc-300">
                {profile.availability} · Dhaka
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-zinc-50 sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              Engineering Scalable{" "}
              <span className="text-gradient">SaaS &amp; AI-Powered</span>{" "}
              Systems.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I&apos;m <strong className="font-semibold text-zinc-100">{profile.name}</strong> — a{" "}
              {profile.role} crafting multi-tenant backends, fast Next.js interfaces, and agentic
              AI workflows with{" "}
              <span className="text-zinc-200">TypeScript, PostgreSQL, Drizzle ORM</span>, and{" "}
              <span className="text-zinc-200">LangGraph</span>.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
              >
                View Selected Work
                <HiArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111113] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                Contact &amp; Hiring
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 font-mono text-xs text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.03] hover:text-cyan-300"
              >
                {copied ? (
                  <>
                    <HiOutlineCheck size={15} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <HiOutlineDuplicate size={15} />
                    <span>{PUBLIC_LINKS.EMAIL}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Proof Row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/8 pt-7"
            >
              {profile.heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-bold tracking-tight text-white">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111113] p-2.5 shadow-2xl shadow-black/50">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-900">
                {!imageError ? (
                  <Image
                    src="/images/profile.jpg"
                    alt={profile.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 380px, 420px"
                    className="object-cover object-top"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-900">
                    <span className="font-display text-7xl font-bold text-zinc-700">IT</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111113] via-[#111113]/40 to-transparent"
                />
              </div>

              {/* Clean bottom meta bar */}
              <div className="mt-2.5 flex items-center justify-between rounded-xl border border-white/6 bg-[#18181b]/70 px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate font-mono text-[11px] text-zinc-200">
                    ibtasam.ts
                  </div>
                  <div className="truncate text-[11px] text-zinc-500">
                    Next.js · NestJS · Drizzle · AI
                  </div>
                </div>
                <a
                  href={PUBLIC_LINKS.GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <FaGithub size={13} />
                  @ibtasamtaha
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
