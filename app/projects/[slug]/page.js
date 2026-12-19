import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineExternalLink,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import ScrollProgress from "@/components/ScrollProgress";
import { projects, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Ibtasam Taha`,
      description: project.summary,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const cs = project.caseStudy;

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-32">
        <Container className="max-w-5xl">
          {/* Back link */}
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111113] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <HiArrowLeft size={14} />
            Back to Selected Work
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                {project.category}
              </span>
              {project.team && (
                <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                  {project.team}
                </span>
              )}
              <span className="font-mono text-xs text-zinc-500">{project.badge}</span>
              <span className="text-zinc-700">·</span>
              <span className="font-mono text-xs text-zinc-500">{project.year}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {cs?.overview || project.description}
            </p>

            {/* Action links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
                >
                  Live Demo
                  <HiOutlineExternalLink size={16} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111113] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  <FaGithub size={15} />
                  {project.githubBackend ? "Client Repo" : "Source Code"}
                </a>
              )}
              {project.githubBackend && (
                <a
                  href={project.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111113] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  <FaGithub size={15} />
                  Server Repo
                </a>
              )}
            </div>
          </div>

          {/* Hero Preview */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111113] p-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-zinc-950">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Meta Strip */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-white/8 bg-[#111113] p-5 sm:grid-cols-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Role
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                {cs?.role || project.role}
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Tech Stack
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Problem & Solution */}
          {cs?.problem && cs?.solution && (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-[#111113] p-6">
                <p className="eyebrow mb-2">Problem</p>
                <p className="text-sm leading-relaxed text-zinc-300">{cs.problem}</p>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-[#111518] p-6">
                <p className="eyebrow mb-2">Solution</p>
                <p className="text-sm leading-relaxed text-zinc-200">{cs.solution}</p>
              </div>
            </div>
          )}

          {/* My Contributions (for collaborative team projects) */}
          {cs?.myContributions && cs.myContributions.length > 0 && (
            <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-[#101614] p-6">
              <p className="eyebrow mb-2 text-emerald-400">Collaborative Team Project</p>
              <h2 className="font-display text-lg font-bold text-white">
                My Contributions (4-Member Team)
              </h2>
              <p className="mt-1.5 text-xs text-zinc-400">
                Built together with 3 teammates — here are the modules I contributed to:
              </p>
              <ul className="mt-4 space-y-2.5">
                {cs.myContributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-emerald-400" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* System Architecture Flow */}
          {cs?.architecture && cs.architecture.length > 0 && (
            <div className="mt-8 rounded-2xl border border-white/8 bg-[#111113] p-6">
              <p className="eyebrow mb-4">System Architecture Flow</p>
              <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
                {cs.architecture.map((node, idx) => (
                  <div key={node.label} className="flex flex-1 items-center gap-3">
                    <div className="flex-1 rounded-xl border border-white/10 bg-[#18181b] p-4">
                      <div className="font-mono text-[10px] text-cyan-400">
                        0{idx + 1}
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-white">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-400">{node.detail}</div>
                    </div>
                    {idx < cs.architecture.length - 1 && (
                      <HiArrowRight
                        size={16}
                        className="hidden shrink-0 text-cyan-400/60 md:block"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Breakdown */}
          {cs && (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {cs.frontend && (
                <div className="rounded-2xl border border-white/8 bg-[#111113] p-6">
                  <h2 className="font-display text-lg font-bold text-white">
                    Frontend Implementation
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {cs.frontend.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-cyan-400" size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {cs.backend && (
                <div className="rounded-2xl border border-white/8 bg-[#111113] p-6">
                  <h2 className="font-display text-lg font-bold text-white">
                    Backend &amp; Data Layer
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {cs.backend.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-cyan-400" size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          {cs?.features && (
            <div className="mt-8 rounded-2xl border border-white/8 bg-[#111113] p-6">
              <h2 className="font-display text-lg font-bold text-white">Key Features</h2>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {cs.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-[#18181b]/60 p-3 text-sm text-zinc-200"
                  >
                    <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-emerald-400" size={16} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
              {cs.highlight && (
                <p className="mt-5 border-t border-white/8 pt-4 text-sm leading-relaxed text-zinc-400">
                  <strong className="text-zinc-200">Engineering Highlight: </strong>
                  {cs.highlight}
                </p>
              )}
            </div>
          )}

          {/* Prev / Next Project Navigation */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/8 pt-8 sm:grid-cols-2">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-2xl border border-white/8 bg-[#111113] p-5 transition-colors hover:border-cyan-400/35"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                <HiArrowLeft size={12} /> Previous Project
              </span>
              <div className="mt-1 font-display text-lg font-bold text-white group-hover:text-cyan-300">
                {prevProject.title}
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-white/8 bg-[#111113] p-5 text-right transition-colors hover:border-cyan-400/35"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Next Project <HiArrowRight size={12} />
              </span>
              <div className="mt-1 font-display text-lg font-bold text-white group-hover:text-cyan-300">
                {nextProject.title}
              </div>
            </Link>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}
