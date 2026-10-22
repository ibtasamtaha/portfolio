"use client";

import { memo, useRef } from "react";
import { motion } from "framer-motion";
import {
  SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiNestjs,
  SiMongodb, SiPostgresql, SiPrisma, SiDocker, SiNginx,
  SiGit, SiGithub, SiVercel, SiFramer
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";

const techItems = [
  { name: "Next.js",      icon: SiNextdotjs,  color: "#FFFFFF"  },
  { name: "React",        icon: SiReact,      color: "#61DAFB"  },
  { name: "TypeScript",   icon: SiTypescript, color: "#3178C6"  },
  { name: "JavaScript",   icon: SiJavascript, color: "#F7DF1E"  },
  { name: "Tailwind CSS", icon: SiTailwindcss,color: "#06B6D4"  },
  { name: "Node.js",      icon: SiNodedotjs,  color: "#339933"  },
  { name: "Express.js",   icon: SiExpress,    color: "#E2E8F0"  },
  { name: "NestJS",       icon: SiNestjs,     color: "#E0234E"  },
  { name: "MongoDB",      icon: SiMongodb,    color: "#47A248"  },
  { name: "PostgreSQL",   icon: SiPostgresql, color: "#336791"  },
  { name: "Prisma ORM",   icon: SiPrisma,     color: "#E2E8F0"  },
  { name: "Docker",       icon: SiDocker,     color: "#2496ED"  },
  { name: "Nginx",        icon: SiNginx,      color: "#009639"  },
  { name: "AWS",          icon: FaAws,        color: "#FF9900"  },
  { name: "Git",          icon: SiGit,        color: "#F05032"  },
  { name: "GitHub",       icon: SiGithub,     color: "#FFFFFF"  },
  { name: "Vercel",       icon: SiVercel,     color: "#FFFFFF"  },
  { name: "LangChain",    icon: HiOutlineSparkles, color: "#38BDF8" },
  { name: "Framer Motion",icon: SiFramer,     color: "#0055FF"  },
];

// Duplicate for seamless infinite loop
const allItems = [...techItems, ...techItems];

const TechMarquee = memo(() => {
  return (
    <div className="py-10 relative z-10 overflow-hidden border-y border-white/5 bg-white/[0.02]">
      {/* Left fade */}
      <div className="absolute top-0 left-0 w-24 md:w-40 h-full bg-gradient-to-r from-[#020617] to-transparent z-20 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute top-0 right-0 w-24 md:w-40 h-full bg-gradient-to-l from-[#020617] to-transparent z-20 pointer-events-none" />

      {/* Framer Motion infinite scroll track */}
      <motion.div
        className="flex flex-row items-center gap-0 whitespace-nowrap"
        style={{ width: "max-content" }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 35,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {allItems.map((tech, i) => (
          <div
            key={`${tech.name}-${i}`}
            className="inline-flex flex-row items-center gap-3 mx-8 md:mx-12 text-gray-600 transition-all duration-300 hover:text-gray-200 group cursor-default shrink-0"
          >
            <tech.icon
              className="text-[22px] md:text-[28px] shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{ color: tech.color }}
            />
            <span className="text-sm md:text-base font-black uppercase tracking-[0.18em] transition-colors duration-300 group-hover:text-white shrink-0">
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
