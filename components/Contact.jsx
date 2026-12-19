"use client";

import { memo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiCheckCircle,
  HiExclamationCircle,
  HiOutlineCheck,
  HiOutlineDuplicate,
} from "react-icons/hi";
import { FiSend } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import Container from "./Container";
import SpotlightCard from "./SpotlightCard";
import { PUBLIC_LINKS } from "@/lib/constants";
import { profile } from "@/data/profile";

const Contact = memo(() => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [responseMessage, setResponseMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handlePrefill = (e) => {
      if (e.detail) {
        setFormData((prev) => ({
          ...prev,
          name: e.detail.name || prev.name,
          email: e.detail.email || prev.email,
          subject: e.detail.subject || prev.subject,
          message: e.detail.message || prev.message,
        }));
      }
    };
    window.addEventListener("prefill-contact", handlePrefill);
    return () => window.removeEventListener("prefill-contact", handlePrefill);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_LINKS.EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PUBLIC_LINKS.EMAIL}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = "Name must be at least 2 characters.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      next.subject = "Subject must be at least 3 characters.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (data.fallback === "mailto") {
          const mailtoSubject = encodeURIComponent(formData.subject.trim());
          const mailtoBody = encodeURIComponent(
            `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
          );
          window.location.href = `mailto:${PUBLIC_LINKS.EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
        }

        setStatus("success");
        setResponseMessage(data.message || "Your message has been sent.");
        setFormData({ name: "", email: "", subject: "", message: "", website: "" });

        setTimeout(() => {
          setStatus("idle");
          setResponseMessage("");
        }, 5000);
      } else {
        setStatus("error");
        setResponseMessage(data.message || "Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setResponseMessage("Network error. Please check your connection and try again.");
    }
  };

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-[#18181b]/70 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:outline-none ${
      hasError ? "border-rose-500/60" : "border-white/10"
    }`;

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Direct Hiring Info */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">05 // Contact &amp; Hiring</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-[2.75rem]">
              Let&apos;s build something <span className="text-gradient">reliable.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to full-time software engineering roles, remote teams, and ambitious freelance
              builds. {profile.replySla}.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email */}
              <SpotlightCard className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                      <HiOutlineMail size={19} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Email (Direct &amp; Hiring)
                      </div>
                      <a
                        href={`mailto:${PUBLIC_LINKS.EMAIL}`}
                        className="block truncate text-sm font-semibold text-zinc-100 transition-colors hover:text-cyan-300"
                      >
                        {PUBLIC_LINKS.EMAIL}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:text-cyan-300"
                  >
                    {copied ? (
                      <HiOutlineCheck size={15} className="text-emerald-400" />
                    ) : (
                      <HiOutlineDuplicate size={15} />
                    )}
                  </button>
                </div>
              </SpotlightCard>

              {/* LinkedIn */}
              <SpotlightCard className="p-4">
                <a
                  href={PUBLIC_LINKS.LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                    <FaLinkedin size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      LinkedIn (Hiring &amp; Network)
                    </div>
                    <div className="truncate text-sm font-semibold text-zinc-100 transition-colors hover:text-cyan-300">
                      linkedin.com/in/ibtasam-taha
                    </div>
                  </div>
                </a>
              </SpotlightCard>

              {/* Location */}
              <SpotlightCard className="p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-cyan-400">
                    <HiOutlineLocationMarker size={19} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-zinc-100">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: FaGithub, href: PUBLIC_LINKS.GITHUB, label: "GitHub" },
                { icon: FaLinkedin, href: PUBLIC_LINKS.LINKEDIN, label: "LinkedIn" },
                { icon: FaFacebook, href: PUBLIC_LINKS.FACEBOOK, label: "Facebook" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111113] text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                  >
                    <HiCheckCircle size={18} className="shrink-0" />
                    <span>{responseMessage}</span>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mb-5 flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
                  >
                    <HiExclamationCircle size={18} className="shrink-0" />
                    <span>{responseMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    value={formData.website}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={errors.name ? "true" : "false"}
                      className={inputBase(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={errors.email ? "true" : "false"}
                      className={inputBase(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Role opportunity or project inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    aria-invalid={errors.subject ? "true" : "false"}
                    className={inputBase(errors.subject)}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the role, timeline, or project scope..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={errors.message ? "true" : "false"}
                    className={`${inputBase(errors.message)} resize-none`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-50 py-3.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend size={15} />
                    </>
                  )}
                </button>

                <p className="text-center font-mono text-[11px] text-zinc-500">
                  Prefer your email client?{" "}
                  <a
                    href={`mailto:${PUBLIC_LINKS.EMAIL}?subject=${encodeURIComponent(
                      "Hiring / Project Inquiry"
                    )}`}
                    className="text-cyan-400 underline-offset-4 hover:underline"
                  >
                    Write directly to {PUBLIC_LINKS.EMAIL}
                  </a>
                </p>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </Container>
    </section>
  );
});

Contact.displayName = "Contact";
export default Contact;
