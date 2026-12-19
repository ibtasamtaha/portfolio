"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPostgresql,
  SiDrizzle,
  SiRedis,
  SiMongodb,
  SiZod,
  SiDocker,
  SiNginx,
  SiGithubactions,
  SiVitest,
  SiVercel,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";

const techItems = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#E2E8F0" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Drizzle ORM", icon: SiDrizzle, color: "#C5F74F" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "LangGraph", icon: HiOutlineSparkles, color: "#22D3EE" },
  { name: "Zod", icon: SiZod, color: "#3E67B1" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Nginx", icon: SiNginx, color: "#009639" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
  { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
];

const allItems = [...techItems, ...techItems];

const TechMarquee = memo(() => {
  return (
    <div
      aria-label="Core Technologies"
      className="relative overflow-hidden border-y border-white/8 bg-[#111113]/60 py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#09090b] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#09090b] to-transparent sm:w-28"
      />

      <motion.div
        className="flex w-max flex-row items-center whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 38,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {allItems.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            className="group mx-7 inline-flex shrink-0 cursor-default items-center gap-2.5 text-zinc-500 transition-colors duration-200 hover:text-zinc-100 md:mx-10"
          >
            <tech.icon
              size={18}
              className="shrink-0 opacity-70 transition-all duration-200 group-hover:scale-110 group-hover:opacity-100"
              style={{ color: tech.color }}
            />
            <span className="font-mono text-xs font-medium tracking-wider uppercase">
              {tech.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
});

TechMarquee.displayName = "TechMarquee";
export default TechMarquee;
