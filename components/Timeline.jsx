"use client";

import { useRef, useMemo, useState, useEffect, useSyncExternalStore } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";
import { HiOutlineAcademicCap } from "react-icons/hi";
import Container from "./Container";
import SpotlightCard from "./SpotlightCard";
import GithubCalendarWidget from "./GithubCalendarWidget";
import { profile } from "@/data/profile";

const emptySubscribe = () => () => {};

export default function Timeline() {
  const shouldReduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const containerRef = useRef(null);

  const phases = useMemo(
    () => ["FOUNDATION", "FRONTEND", "FULL STACK", "SAAS & AI"],
    []
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const indicatorTop = useTransform(smoothProgress, [0, 1], ["2%", "98%"]);
  const activePhaseIndex = useTransform(
    scrollYProgress,
    [0, 0.3, 0.62, 1],
    [0, 1, 2, 3]
  );

  const [currentPhase, setCurrentPhase] = useState("FOUNDATION");

  useEffect(() => {
    return activePhaseIndex.on("change", (latest) => {
      const idx = Math.min(Math.max(Math.round(latest), 0), phases.length - 1);
      setCurrentPhase(phases[idx]);
    });
  }, [activePhaseIndex, phases]);

  return (
    <section id="journey" className="relative py-20 md:py-28">
      <Container>
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">03 // Journey &amp; Education</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.75rem]">
              Developer <span className="text-gradient">Timeline</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              From web fundamentals to shipping full-stack applications, multi-tenant SaaS
              architectures, and applied AI workflows.
            </p>
          </div>

          <div className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-white/8 bg-[#111113] p-1.5">
            {phases.map((ph, idx) => {
              const isActive = currentPhase === ph;
              return (
                <div key={ph} className="flex items-center gap-1.5">
                  <span
                    className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider transition-colors ${
                      isActive
                        ? "bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/35"
                        : "text-zinc-500"
                    }`}
                  >
                    {ph}
                  </span>
                  {idx < phases.length - 1 && (
                    <span className="font-mono text-[10px] text-zinc-700">→</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Vertical Timeline with Restored Paper Plane Scroll Indicator */}
        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2"
          />

          {/* Progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: mounted && shouldReduceMotion ? 1 : smoothProgress }}
            className="absolute bottom-0 left-5 top-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-cyan-400/40 via-cyan-400 to-cyan-300 md:left-1/2"
          />

          {/* Restored Scrolling Paper Plane Icon (always visible, respects reduced motion) */}
          <motion.div
            aria-hidden="true"
            style={{ top: mounted && shouldReduceMotion ? "98%" : indicatorTop }}
            className="pointer-events-none absolute left-5 z-30 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/60 bg-[#09090b] text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.5)]">
              <FaPaperPlane size={14} className="translate-y-[1px] rotate-[135deg]" />
            </div>
          </motion.div>

          <div className="space-y-8 md:space-y-10">
            {profile.timeline.map((event, idx) => {
              const isRight = idx % 2 === 0;
              const isCurrent = event.status === "CURRENT";

              return (
                <div
                  key={event.year}
                  className={`relative flex items-start md:items-center ${
                    isRight ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Node dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 top-6 z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                      isCurrent
                        ? "border-cyan-200 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                        : "border-zinc-500 bg-[#09090b]"
                    }`}
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full pl-12 md:w-1/2 ${
                      isRight ? "md:pl-12 md:pr-0" : "md:pl-0 md:pr-12 md:text-right"
                    }`}
                  >
                    <SpotlightCard
                      className={`p-5 sm:p-6 ${
                        isCurrent ? "border-cyan-400/30 bg-[#111518]" : ""
                      }`}
                    >
                      <div
                        className={`mb-2.5 flex flex-wrap items-center gap-2 ${
                          isRight ? "md:justify-start" : "md:justify-end"
                        }`}
                      >
                        <span className="font-mono text-xs font-medium text-cyan-400">
                          {event.year}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            isCurrent
                              ? "border border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                              : "border border-white/8 bg-white/[0.03] text-zinc-500"
                          }`}
                        >
                          {event.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold tracking-tight text-white">
                        {event.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {event.desc}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap gap-1.5 ${
                          isRight ? "md:justify-start" : "md:justify-end"
                        }`}
                      >
                        {event.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Inline Education Strip */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {profile.education.map((edu) => (
            <SpotlightCard key={edu.title} className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                  <HiOutlineAcademicCap size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {edu.period}
                    </span>
                    <span className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                      {edu.status}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-zinc-100">
                    {edu.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* GitHub Activity */}
        <GithubCalendarWidget username="ibtasamtaha" />
      </Container>
    </section>
  );
}
