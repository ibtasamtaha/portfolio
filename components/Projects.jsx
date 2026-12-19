"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink, HiArrowRight } from "react-icons/hi";
import Container from "./Container";
import SpotlightCard from "./SpotlightCard";
import { projects, projectCategories } from "@/data/projects";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <Container>
        {/* Header + Filter Bar */}
        <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">01 // Selected Work</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.75rem]">
              Production <span className="text-gradient">Projects</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Full-stack web platforms, SaaS marketplaces, and AI interfaces engineered with clean
              architecture and real deployment workflows.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-white/8 bg-[#111113] p-1"
          >
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium ${
                    isActive
                      ? "bg-cyan-400 text-zinc-950"
                      : "text-zinc-400 transition-colors duration-150 hover:text-zinc-100"
                  }`}
                >
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured =
                activeCategory === "All" && (project.featured || idx === 0);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={isFeatured ? "md:col-span-2" : ""}
                >
                  <SpotlightCard className="group h-full overflow-hidden">
                    <div
                      className={`flex h-full flex-col ${
                        isFeatured ? "lg:grid lg:grid-cols-12" : ""
                      }`}
                    >
                      {/* Preview Image */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`relative block overflow-hidden bg-zinc-950 ${
                          isFeatured
                            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]"
                            : "aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes={
                            isFeatured
                              ? "(max-width: 1024px) 100vw, 60vw"
                              : "(max-width: 768px) 100vw, 50vw"
                          }
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/65 via-transparent to-transparent"
                        />
                        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                          <span className="rounded-md border border-white/15 bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300 backdrop-blur-md">
                            {project.category}
                          </span>
                          {isFeatured && (
                            <span className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                              Featured
                            </span>
                          )}
                          {project.team && (
                            <span className="rounded-md border border-white/15 bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-md">
                              {project.teamLabel || "Team Project"}
                            </span>
                          )}
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div
                        className={`flex flex-1 flex-col justify-between p-6 ${
                          isFeatured ? "lg:col-span-5 lg:p-8" : ""
                        }`}
                      >
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <span className="font-mono text-[11px] text-zinc-500">
                              {project.badge}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-600">
                              {project.year}
                            </span>
                          </div>

                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-block font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-cyan-300"
                          >
                            {project.title}
                          </Link>

                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                            {project.summary}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.tech.slice(0, isFeatured ? 6 : 4).map((t) => (
                              <span
                                key={t}
                                className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                              >
                                {t}
                              </span>
                            ))}
                            {project.tech.length > (isFeatured ? 6 : 4) && (
                              <span className="rounded-md border border-white/8 bg-white/[0.02] px-2 py-1 font-mono text-[11px] text-zinc-500">
                                +{project.tech.length - (isFeatured ? 6 : 4)}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                          >
                            Case Study
                            <HiArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} Source Code`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                              >
                                <FaGithub size={13} />
                                {project.githubBackend ? "Client" : "Code"}
                              </a>
                            )}
                            {project.githubBackend && (
                              <a
                                href={project.githubBackend}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} Server Code`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                              >
                                <FaGithub size={13} />
                                Server
                              </a>
                            )}
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} Live Demo`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 font-mono text-[11px] text-cyan-300 transition-colors hover:bg-cyan-400/20"
                              >
                                Live
                                <HiOutlineExternalLink size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
