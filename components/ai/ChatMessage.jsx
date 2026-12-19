"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiOutlineExternalLink,
  HiArrowRight,
  HiOutlineDuplicate,
  HiOutlineCheck,
} from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PUBLIC_LINKS } from "@/lib/constants";

function formatLinksAndBold(text, keyPrefix) {
  // Parse markdown links [label](url) first
  const linkParts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);

  return linkParts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      const isSafeExternal =
        href.startsWith("https://") ||
        href.startsWith("http://") ||
        href.startsWith("mailto:");

      if (isInternal) {
        return (
          <Link
            key={`${keyPrefix}-link-${idx}`}
            href={href}
            className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {label}
          </Link>
        );
      }

      if (isSafeExternal) {
        return (
          <a
            key={`${keyPrefix}-ext-${idx}`}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {label}
          </a>
        );
      }

      return label;
    }

    // Parse **bold** text
    const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
    return boldParts.map((bPart, bIdx) => {
      if (bPart.startsWith("**") && bPart.endsWith("**") && bPart.length > 4) {
        return (
          <strong
            key={`${keyPrefix}-b-${idx}-${bIdx}`}
            className="font-semibold text-white"
          >
            {bPart.slice(2, -2)}
          </strong>
        );
      }
      return bPart;
    });
  });
}

function formatInlineText(text, keyPrefix = "t") {
  if (!text) return null;
  const codeParts = text.split(/(`[^`]+`)/g);

  return codeParts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-code-${idx}`}
          className="inline-block max-w-full break-all rounded border border-cyan-400/25 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return formatLinksAndBold(part, `${keyPrefix}-${idx}`);
  });
}

function formatText(text) {
  if (!text) return null;
  const blocks = text.split(/(```[\s\S]*?```)/g);

  return blocks.map((block, bIdx) => {
    if (block.startsWith("```") && block.endsWith("```")) {
      const firstLineEnd = block.indexOf("\n");
      const lang = firstLineEnd !== -1 ? block.slice(3, firstLineEnd).trim() : "";
      const code =
        firstLineEnd !== -1 ? block.slice(firstLineEnd + 1, -3) : block.slice(3, -3);

      return (
        <div
          key={bIdx}
          className="my-2 overflow-hidden rounded-xl border border-white/10 bg-[#09090b]"
        >
          {lang && (
            <div className="border-b border-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {lang}
            </div>
          )}
          <pre className="custom-scrollbar m-0 overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-cyan-300">
            <code>{code.trim()}</code>
          </pre>
        </div>
      );
    }

    const lines = block.split("\n");
    return (
      <div key={bIdx} className="w-full">
        {lines.map((line, i) => {
          const trimmed = line.trim();
          if (trimmed === "") return <div key={i} className="h-2" />;

          if (trimmed.startsWith("### ") || trimmed.startsWith("## ")) {
            const headingText = trimmed.replace(/^#{2,3}\s+/, "");
            return (
              <p
                key={i}
                className="mb-1 mt-2 font-display text-xs font-bold uppercase tracking-wider text-cyan-300"
              >
                {formatInlineText(headingText, `h-${bIdx}-${i}`)}
              </p>
            );
          }

          if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
            return (
              <li
                key={i}
                className="my-0.5 ml-4 list-disc break-words text-sm leading-relaxed text-zinc-200 [overflow-wrap:anywhere]"
              >
                {formatInlineText(trimmed.slice(2), `li-${bIdx}-${i}`)}
              </li>
            );
          }

          return (
            <p
              key={i}
              className="mb-1 break-words text-sm leading-relaxed text-zinc-200 [overflow-wrap:anywhere]"
            >
              {formatInlineText(line, `p-${bIdx}-${i}`)}
            </p>
          );
        })}
      </div>
    );
  });
}

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`group mb-3.5 flex w-full flex-col ${isUser ? "items-end" : "items-start"}`}
    >
      <div
        className={`relative min-w-0 max-w-[92%] overflow-hidden rounded-2xl px-3.5 py-2.5 ${
          isUser
            ? "rounded-br-sm border border-cyan-400/30 bg-cyan-400/15 text-zinc-50"
            : "rounded-bl-sm border border-white/8 bg-[#18181b] text-zinc-200"
        }`}
      >
        {!isUser && (
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                Taha AI
              </span>
            </div>

            {!message.isStreaming && message.content && (
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy response"
                className="flex h-5 w-5 items-center justify-center rounded text-zinc-500 opacity-70 transition-all hover:bg-white/[0.06] hover:text-cyan-300 hover:opacity-100"
              >
                {copied ? (
                  <HiOutlineCheck size={12} className="text-emerald-400" />
                ) : (
                  <HiOutlineDuplicate size={12} />
                )}
              </button>
            )}
          </div>
        )}

        <div className="min-w-0 max-w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
          {formatText(message.content)}
          {message.isStreaming && (
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse rounded-[1px] bg-cyan-400 align-middle" />
          )}
        </div>
      </div>

      {/* Attached Project Card */}
      {!isUser && message.projectCard && (
        <div className="mt-2 w-[90%] overflow-hidden rounded-xl border border-white/10 bg-[#18181b]">
          {message.projectCard.image && (
            <div className="relative h-28 w-full bg-zinc-950">
              <Image
                src={message.projectCard.image}
                alt={message.projectCard.name}
                fill
                sizes="340px"
                className="object-cover object-top"
              />
            </div>
          )}
          <div className="p-3.5">
            <h4 className="font-display text-sm font-bold text-white">
              {message.projectCard.name}
            </h4>
            <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
              {message.projectCard.summary || message.projectCard.description}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <Link
                href={`/projects/${message.projectCard.slug || message.projectCard.id}`}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400 hover:text-cyan-300"
              >
                Case Study <HiArrowRight size={12} />
              </Link>
              <div className="flex items-center gap-1.5">
                {message.projectCard.github && (
                  <a
                    href={message.projectCard.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/10 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <FaGithub size={12} />
                  </a>
                )}
                {message.projectCard.live && (
                  <a
                    href={message.projectCard.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-cyan-400/30 p-1.5 text-cyan-300 hover:bg-cyan-400/10"
                  >
                    <HiOutlineExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact CTAs */}
      {!isUser && message.contactCta && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          <a
            href={`mailto:${PUBLIC_LINKS.EMAIL}`}
            className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-[11px] text-cyan-300 hover:bg-cyan-400/20"
          >
            Email Ibtasam
          </a>
          <a
            href={PUBLIC_LINKS.LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#18181b] px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:text-white"
          >
            <FaLinkedin size={11} /> LinkedIn
          </a>
          <a
            href={PUBLIC_LINKS.GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#18181b] px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:text-white"
          >
            <FaGithub size={11} /> GitHub
          </a>
        </div>
      )}
    </motion.div>
  );
}
