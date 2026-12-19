"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineSparkles,
  HiX,
  HiOutlinePaperAirplane,
  HiOutlineRefresh,
  HiOutlineArrowsExpand,
  HiOutlineStop,
} from "react-icons/hi";
import ChatMessage from "./ChatMessage";
import QuickActions from "./QuickActions";
import { PUBLIC_LINKS } from "@/lib/constants";

const STORAGE_KEY = "taha-ai-history-v4";

const INITIAL_MESSAGE = {
  role: "model",
  content:
    "Hi! I'm **Taha AI** 👋\nAsk about Ibtasam's **tech stack**, **shipped projects**, or paste a **job description** to check hiring fit — in **English** or **বাংলা / Banglish**.",
};

export default function TahaAIWidget() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);
  const isRequesting = useRef(false);

  // Restore session conversation on mount (client-only, zero hydration mismatch)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Save conversation updates (skip in-progress streaming marker)
  useEffect(() => {
    if (isLoading) return;
    try {
      const clean = messages.slice(-20).map((m) => ({
        role: m.role,
        content: m.content,
        ...(m.projectCard ? { projectCard: m.projectCard } : {}),
        ...(m.contactCta ? { contactCta: m.contactCta } : {}),
      }));
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore quota errors
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const onOpenEvent = () => setIsOpen(true);
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("open-taha-ai", onOpenEvent);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-taha-ai", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      if (!isLoading) {
        setTimeout(() => inputRef.current?.focus(), 60);
      }
    }
  }, [messages, isOpen, isLoading, statusText]);

  const handleAction = (action) => {
    if (!action?.type) return;

    if (action.type === "navigate") {
      const el = document.getElementById(action.target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${action.target}`);
      }
    } else if (action.type === "open_route" && action.path) {
      router.push(action.path);
    } else if (action.type === "open_github") {
      window.open(PUBLIC_LINKS.GITHUB, "_blank", "noopener,noreferrer");
    } else if (action.type === "text") {
      handleSendMessage(action.text);
    } else if (action.type === "show_project") {
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === "model") {
          return [...prev.slice(0, -1), { ...last, projectCard: action.project }];
        }
        return prev;
      });
    } else if (action.type === "prepare_contact") {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else router.push("/#contact");
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("prefill-contact", { detail: action.data }));
      }, 150);
    } else if (action.type === "show_contact_cta") {
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === "model") {
          return [...prev.slice(0, -1), { ...last, contactCta: true }];
        }
        return prev;
      });
    }
  };

  const handleStop = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
    setStatusText("");
    isRequesting.current = false;
    setMessages((prev) =>
      prev.map((m, idx) =>
        idx === prev.length - 1 && m.isStreaming ? { ...m, isStreaming: false } : m
      )
    );
  };

  const handleReset = () => {
    handleStop();
    setMessages([INITIAL_MESSAGE]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSendMessage = async (customText = null) => {
    const textToSend = (customText ?? input).trim();
    if (!textToSend || isLoading || isRequesting.current) return;

    isRequesting.current = true;
    setInput("");

    const historySnapshot = messages.slice(-10).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [
      ...prev,
      { role: "user", content: textToSend },
      { role: "model", content: "", isStreaming: true },
    ]);
    setIsLoading(true);
    setStatusText("Thinking...");

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historySnapshot,
          stream: true,
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to connect to Taha AI.");
      }

      // JSON fallback if upstream returned JSON instead of SSE
      if (contentType.includes("application/json")) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev.slice(0, -1),
          { role: "model", content: data.message || "", isStreaming: false },
        ]);
        if (data.actions?.length > 0) data.actions.forEach(handleAction);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("Streaming unavailable.");

      const decoder = new TextDecoder();
      let buffer = "";
      let pendingActions = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const rawEvent of events) {
          const dataLine = rawEvent
            .split("\n")
            .find((l) => l.trim().startsWith("data:"));
          if (!dataLine) continue;

          let evt;
          try {
            evt = JSON.parse(dataLine.trim().slice(5).trim());
          } catch {
            continue;
          }

          if (evt.type === "status") {
            setStatusText(evt.text || "Working...");
          } else if (evt.type === "reset") {
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (!last || last.role !== "model") return prev;
              return [...prev.slice(0, -1), { ...last, content: "", isStreaming: true }];
            });
          } else if (evt.type === "delta" && evt.content) {
            setStatusText("");
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (!last || last.role !== "model") return prev;
              return [
                ...prev.slice(0, -1),
                { ...last, content: last.content + evt.content, isStreaming: true },
              ];
            });
          } else if (evt.type === "actions" && Array.isArray(evt.actions)) {
            pendingActions = evt.actions;
          } else if (evt.type === "error") {
            throw new Error(evt.message || "Stream interrupted.");
          } else if (evt.type === "done") {
            if (Array.isArray(evt.actions) && evt.actions.length > 0) {
              pendingActions = evt.actions;
            }
          }
        }
      }

      setMessages((prev) =>
        prev.map((m, idx) =>
          idx === prev.length - 1 && m.role === "model"
            ? { ...m, isStreaming: false }
            : m
        )
      );

      if (pendingActions.length > 0) {
        pendingActions.forEach(handleAction);
      }
    } catch (err) {
      if (err?.name === "AbortError") return;
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "model",
          content:
            err.message ||
            "Unable to connect right now. Please contact Ibtasam via Email or LinkedIn.",
          contactCta: true,
          isStreaming: false,
        },
      ]);
    } finally {
      abortControllerRef.current = null;
      setIsLoading(false);
      setStatusText("");
      isRequesting.current = false;
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Taha AI Assistant"
            className="fixed bottom-5 right-5 z-[160] flex items-center gap-2 rounded-full border border-white/12 bg-[#111113]/95 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl shadow-black/60 backdrop-blur-xl transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <HiOutlineSparkles size={15} className="text-cyan-400" />
            <span className="hidden sm:inline">Ask Taha AI</span>
            <kbd className="hidden rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline">
              ⌘J
            </kbd>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onWheel={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Taha AI Assistant"
            className={`fixed bottom-4 right-4 z-[170] flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#111113] shadow-2xl shadow-black/70 transition-[width,height] duration-200 ${
              isExpanded
                ? "h-[82vh] w-[calc(100vw-2rem)] max-w-[680px]"
                : "h-[560px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-[400px]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#0c0c0f] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-400">
                  <HiOutlineSparkles size={16} />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">Taha AI</div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Agentic · Streaming · EN / বাংলা
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  <HiOutlineRefresh size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
                  title={isExpanded ? "Compact view" : "Expand view"}
                  className="hidden h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-cyan-300 sm:flex"
                >
                  <HiOutlineArrowsExpand size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <HiX size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="custom-scrollbar flex-1 overflow-y-auto p-4">
              {messages.map((msg, idx) => {
                // Skip rendering empty placeholder bubble while tool status shows instead
                if (msg.isStreaming && !msg.content && statusText) return null;
                return <ChatMessage key={idx} message={msg} />;
              })}

              {messages.length === 1 && <QuickActions onAction={handleAction} />}

              {isLoading && statusText && (
                <div className="mb-3 flex w-fit items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-2 font-mono text-[11px] text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-cyan-400" />
                  <span>{statusText}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 border-t border-white/8 bg-[#0c0c0f] p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask stack, projects, or paste a JD..."
                className="flex-1 rounded-xl border border-white/10 bg-[#18181b] px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400/50 focus:outline-none"
              />
              {isLoading ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop generating"
                  title="Stop"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/15 text-rose-300 transition-colors hover:bg-rose-500/25"
                >
                  <HiOutlineStop size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-zinc-950 transition-colors hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <HiOutlinePaperAirplane size={16} className="rotate-90" />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
