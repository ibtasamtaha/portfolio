"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlineCheckCircle, HiArrowRight } from "react-icons/hi";

export default function ServiceModal({ isOpen, onClose, service }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!service) return null;

  const handleCTA = () => {
    onClose();
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const Icon = service.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[180] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={service.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onWheel={(e) => e.stopPropagation()}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/8 p-6">
              <div className="flex items-center gap-3.5">
                {Icon && (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-400">
                    <Icon size={22} />
                  </div>
                )}
                <div>
                  <p className="eyebrow">Capability Detail</p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <HiX size={18} />
              </button>
            </div>

            <div className="custom-scrollbar flex-1 overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {service.desc}
              </p>

              <h4 className="mt-6 mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                What I Deliver
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-[#18181b]/60 p-3 text-sm text-zinc-200"
                  >
                    <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-cyan-400" size={16} />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/8 p-5">
              <button
                type="button"
                onClick={handleCTA}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-50 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
              >
                Discuss a Project
                <HiArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
