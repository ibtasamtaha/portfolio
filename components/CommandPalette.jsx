"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import {
  HiOutlineSearch,
  HiOutlineArrowRight,
  HiOutlineMail,
  HiOutlineSparkles,
  HiOutlineCode,
  HiOutlineCheck,
} from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { projects } from "@/data/projects";
import { PUBLIC_LINKS } from "@/lib/constants";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  const closePalette = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) setQuery("");
          return !prev;
        });
      } else if (e.key === "Escape") {
        closePalette();
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navigateToSection = (id) => {
    closePalette();
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const items = useMemo(() => {
    const navItems = [
      { id: "sec-work", group: "Navigate", label: "Featured Work", icon: HiOutlineCode, action: () => navigateToSection("projects") },
      { id: "sec-stack", group: "Navigate", label: "Capabilities & Stack", icon: HiOutlineCode, action: () => navigateToSection("capabilities") },
      { id: "sec-journey", group: "Navigate", label: "Developer Journey", icon: HiOutlineArrowRight, action: () => navigateToSection("journey") },
      { id: "sec-process", group: "Navigate", label: "Engineering Process", icon: HiOutlineArrowRight, action: () => navigateToSection("process") },
      { id: "sec-contact", group: "Navigate", label: "Contact & Hiring", icon: HiOutlineMail, action: () => navigateToSection("contact") },
    ];

    const projectItems = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies",
      label: `${p.title} — ${p.badge}`,
      icon: HiOutlineArrowRight,
      action: () => {
        setOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const quickItems = [
      {
        id: "act-ai",
        group: "Actions",
        label: "Ask Taha AI Assistant",
        icon: HiOutlineSparkles,
        action: () => {
          setOpen(false);
          window.dispatchEvent(new CustomEvent("open-taha-ai"));
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${PUBLIC_LINKS.EMAIL})`,
        icon: copied ? HiOutlineCheck : HiOutlineMail,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PUBLIC_LINKS.EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.href = `mailto:${PUBLIC_LINKS.EMAIL}`;
          }
        },
      },
      {
        id: "act-github",
        group: "Social",
        label: "Open GitHub (@ibtasamtaha)",
        icon: FaGithub,
        action: () => {
          setOpen(false);
          window.open(PUBLIC_LINKS.GITHUB, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Social",
        label: "Open LinkedIn Profile",
        icon: FaLinkedin,
        action: () => {
          setOpen(false);
          window.open(PUBLIC_LINKS.LINKEDIN, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...quickItems, ...navItems, ...projectItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copied, pathname, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    return filtered.reduce((acc, item) => {
      if (!acc[item.group]) acc[item.group] = [];
      acc[item.group].push(item);
      return acc;
    }, {});
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[250] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePalette}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onWheel={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3.5">
              <HiOutlineSearch className="shrink-0 text-zinc-400" size={18} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, section, or action..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
                ESC
              </kbd>
            </div>

            <div className="custom-scrollbar max-h-[360px] overflow-y-auto p-2">
              {Object.keys(grouped).length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-zinc-500">
                  No results for &ldquo;{query}&rdquo;
                </p>
              ) : (
                Object.entries(grouped).map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                      {group}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <item.icon className="text-cyan-400/90" size={16} />
                          <span>{item.label}</span>
                        </span>
                        <HiOutlineArrowRight className="text-zinc-600" size={14} />
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/8 bg-white/[0.02] px-4 py-2 font-mono text-[10px] text-zinc-500">
              <span>Navigate quickly with Command Palette</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
