"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX, HiOutlineSearch } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "./Container";
import { PUBLIC_LINKS } from "@/lib/constants";
import { profile } from "@/data/profile";

const navLinks = [
  { name: "Work", id: "projects", href: "/#projects" },
  { name: "Stack", id: "capabilities", href: "/#capabilities" },
  { name: "Journey", id: "journey", href: "/#journey" },
  { name: "Contact", id: "contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        if (pathname === "/") {
          const ids = ["home", "projects", "capabilities", "journey", "contact"];
          const current = ids.find((id) => {
            const el = document.getElementById(id);
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            return rect.top <= 180 && rect.bottom >= 180;
          });
          if (current) setActiveSection(current);
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/8 bg-[#09090b]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-cyan-400"
        >
          {profile.brandMark}
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 md:flex">
          <div className="flex items-center gap-1 rounded-full border border-white/8 bg-[#111113]/80 p-1">
            {navLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Command Palette"
            className="flex items-center gap-2 rounded-lg border border-white/8 bg-[#111113] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <HiOutlineSearch size={14} />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <a
            href={PUBLIC_LINKS.GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={PUBLIC_LINKS.LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
          >
            <FaLinkedin size={16} />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Command Palette"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111113] text-zinc-300"
          >
            <HiOutlineSearch size={18} />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#111113] text-zinc-200"
          >
            {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>
      </Container>

      {/* Mobile Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-white/10 bg-[#09090b]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3 font-display text-lg font-semibold text-zinc-200 transition-colors hover:bg-white/[0.05] hover:text-cyan-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-3 border-t border-white/8 pt-5">
              <a
                href={PUBLIC_LINKS.GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111113] py-2.5 text-sm font-medium text-zinc-200"
              >
                <FaGithub size={16} /> GitHub
              </a>
              <a
                href={PUBLIC_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111113] py-2.5 text-sm font-medium text-zinc-200"
              >
                <FaLinkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
