"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineDesktopComputer,
  HiOutlineServer,
  HiOutlineSparkles,
  HiArrowRight,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import Container from "./Container";
import SpotlightCard from "./SpotlightCard";
import ServiceModal from "./ServiceModal";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { services } from "@/data/services";

const serviceIcons = {
  "saas-web": HiOutlineDesktopComputer,
  "backend-systems": HiOutlineServer,
  "applied-ai": HiOutlineSparkles,
};

export default function Capabilities() {
  const [selectedService, setSelectedService] = useState(null);

  const openService = (svc) => {
    setSelectedService({
      ...svc,
      icon: serviceIcons[svc.id] || HiOutlineServer,
    });
  };

  return (
    <section id="capabilities" className="relative py-20 md:py-28">
      <Container>
        <div className="mb-12 max-w-2xl md:mb-14">
          <p className="eyebrow mb-3">02 // Capabilities &amp; Stack</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.75rem]">
            Engineering <span className="text-gradient">Depth &amp; Craft</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            End-to-end execution across TypeScript frontends, scalable multi-tenant APIs, relational
            data modeling, and production AI workflows.
          </p>
        </div>

        {/* Top Row: Bio + Services Bento */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Bio & Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center gap-2 font-mono text-xs text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  ABOUT.MD
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  Pragmatic full-stack architecture, built to scale cleanly.
                </h3>

                <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {profile.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <blockquote className="mt-6 border-l-2 border-cyan-400/60 pl-4 text-sm italic text-zinc-300">
                  &ldquo;{profile.quote}&rdquo;
                </blockquote>
              </div>

              {/* 4 Concrete Engineering Pillars (no arbitrary % bars) */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/8 pt-6 sm:grid-cols-2">
                {profile.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-white/6 bg-[#18181b]/60 p-3.5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <HiOutlineCheckCircle className="shrink-0 text-cyan-400" size={16} />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="mt-1 pl-6 text-xs leading-relaxed text-zinc-400">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Services Stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {services.map((svc, idx) => {
              const Icon = serviceIcons[svc.id] || HiOutlineServer;
              return (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1"
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-[10px] text-zinc-600">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-white">
                        {svc.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/6 pt-3">
                      <span className="font-mono text-[11px] text-zinc-500">
                        {svc.points[0]}
                      </span>
                      <button
                        type="button"
                        onClick={() => openService(svc)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                      >
                        Details
                        <HiArrowRight size={13} />
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: Categorized Tech Matrix */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="h-full p-5">
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {cat.title}
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {cat.caption}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/8 bg-[#18181b]/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-400/35 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>

      <ServiceModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        service={selectedService}
      />
    </section>
  );
}
