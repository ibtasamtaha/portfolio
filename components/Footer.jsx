"use client";

import { memo } from "react";
import Link from "next/link";
import { HiArrowSmUp } from "react-icons/hi";
import Container from "./Container";
import { profile } from "@/data/profile";

const Footer = memo(() => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#09090b] py-10 pb-24 sm:pb-10">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:pr-44">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-display text-base font-bold tracking-tight text-white"
          >
            {profile.brandMark}
          </Link>
          <span className="text-zinc-700">·</span>
          <span suppressHydrationWarning className="font-mono text-[11px] text-zinc-500">
            © {year} {profile.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <nav aria-label="Footer Navigation" className="flex items-center gap-5 font-mono text-[11px] text-zinc-500">
            <Link href="/#projects" className="transition-colors hover:text-zinc-200">
              Work
            </Link>
            <Link href="/#capabilities" className="transition-colors hover:text-zinc-200">
              Stack
            </Link>
            <Link href="/#journey" className="transition-colors hover:text-zinc-200">
              Journey
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-zinc-200">
              Contact
            </Link>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111113] text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <HiArrowSmUp size={20} />
          </button>
        </div>
      </Container>
    </footer>
  );
});

Footer.displayName = "Footer";
export default Footer;
