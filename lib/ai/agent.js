import { GoogleGenAI, Type } from "@google/genai";
import { getSiteUrl } from "@/lib/constants";
import { AI_CONFIG } from "./config";
import { systemInstruction } from "./instructions";
import { agentTools } from "./tools";
import {
  detectLanguage,
  getLanguageDirective,
  hasDisallowedScript,
  normalizeChunk,
  normalizeAssistantOutput,
  isPromptInjection,
  sanitizeHistory,
} from "./guardrails";

import { profile } from "./knowledge/profile";
import { skills } from "./knowledge/skills";
import { projects } from "./knowledge/projects";
import { contact } from "./knowledge/contact";

const EXCLUDED_TECH = new Set(["python", "fastapi", "fast api", "prisma", "prisma orm"]);

const SKILL_ALIASES = {
  js: "javascript",
  ts: "typescript",
  postgres: "postgresql",
  pg: "postgresql",
  sql: "sql",
  next: "next.js",
  nextjs: "next.js",
  "react.js": "react",
  reactjs: "react",
  node: "node.js",
  nodejs: "node.js",
  express: "express.js",
  expressjs: "express.js",
  nest: "nestjs",
  drizzle: "drizzle orm",
  tailwind: "tailwind css",
  tailwindcss: "tailwind css",
  shadcn: "shadcn/ui",
  rag: "rag systems",
  vector: "pgvector",
  vectordb: "vectordb",
  "vector database": "vectordb",
  "vector databases": "vectordb",
  llm: "openai api",
  llms: "openai api",
  jwt: "jwt & rbac",
  rbac: "jwt & rbac",
  auth: "better auth",
  zod: "zod validation",
  "ci/cd": "ci/cd pipelines",
  cicd: "ci/cd pipelines",
  aws: "aws (ec2, s3, iam)",
  "multi-tenant": "multi-tenant saas",
  "multi tenant": "multi-tenant saas",
  "multi-agent": "multi-agent systems",
  openapi: "swagger / openapi",
  swagger: "swagger / openapi",
  rhf: "react hook form",
  tanstack: "tanstack query",
  "framer": "framer motion",
  "docker-compose": "docker compose",
};

function normalizeSkillTerm(term = "") {
  const cleaned = String(term || "").trim().toLowerCase();
  return SKILL_ALIASES[cleaned] || cleaned;
}

function getAllSkillsFlat() {
  return Array.from(new Set(Object.values(skills).flat()));
}

function matchSingleSkill(rawTerm) {
  const rawLower = String(rawTerm || "").trim().toLowerCase();
  if (!rawLower) return { matched: false, excluded: false, evidence: null };

  if (EXCLUDED_TECH.has(rawLower)) {
    return { matched: false, excluded: true, evidence: null };
  }

  const normalized = normalizeSkillTerm(rawLower);
  const allSkills = getAllSkillsFlat();

  const skillHit = allSkills.find((s) => {
    const sl = s.toLowerCase();
    return sl === rawLower || sl === normalized || sl.includes(normalized) || normalized.includes(sl);
  });

  if (skillHit) {
    return { matched: true, excluded: false, evidence: skillHit };
  }

  const projectHit = projects.find(
    (p) =>
      p.tech.some((t) => t.toLowerCase().includes(normalized)) ||
      p.description.toLowerCase().includes(normalized)
  );

  if (projectHit) {
    return { matched: true, excluded: false, evidence: `${projectHit.name} project` };
  }

  if (["backend", "frontend", "full stack", "full-stack", "fullstack"].includes(rawLower)) {
    return { matched: true, excluded: false, evidence: "Core Full-Stack specialization" };
  }

  return { matched: false, excluded: false, evidence: null };
}

function convertGeminiTypeToJson(schema) {
  if (!schema) return { type: "object", properties: {} };
  const typeMap = {
    [Type.OBJECT]: "object",
    [Type.STRING]: "string",
    [Type.NUMBER]: "number",
    [Type.INTEGER]: "integer",
    [Type.BOOLEAN]: "boolean",
    [Type.ARRAY]: "array",
  };
  const out = { type: typeMap[schema.type] || String(schema.type || "object").toLowerCase() };
  if (schema.description) out.description = schema.description;
  if (schema.properties) {
    out.properties = {};
    for (const [key, val] of Object.entries(schema.properties)) {
      out.properties[key] = convertGeminiTypeToJson(val);
    }
  }
  if (schema.items) out.items = convertGeminiTypeToJson(schema.items);
  if (schema.required) out.required = schema.required;
  return out;
}

const groqTools = agentTools.map((tool) => ({
  type: "function",
  function: {
    name: tool.name,
    description: tool.description,
    parameters: convertGeminiTypeToJson(tool.parameters),
  },
}));

function getToolStatus(name, args, lang) {
  const isBn = lang === "bn" || lang === "banglish";
  switch (name) {
    case "get_profile":
      return isBn ? "প্রোফাইল তথ্য দেখা হচ্ছে..." : "Checking profile...";
    case "verify_capability":
      return isBn
        ? `${args?.capability || "স্কিল"} যাচাই করা হচ্ছে...`
        : `Verifying ${args?.capability || "skill"}...`;
    case "evaluate_job_fit":
      return isBn ? "জব-ফিট বিশ্লেষণ করা হচ্ছে..." : "Evaluating hiring fit...";
    case "get_projects":
      return isBn ? "প্রজেক্টগুলো দেখা হচ্ছে..." : "Searching projects...";
    case "show_project_card":
      return isBn ? "প্রজেক্ট কার্ড লোড হচ্ছে..." : "Loading project card...";
    case "open_case_study":
      return isBn ? "কেস স্টাডি খোলা হচ্ছে..." : "Opening case study...";
    case "get_contact_info":
      return isBn ? "যোগাযোগের তথ্য আনা হচ্ছে..." : "Fetching contact info...";
    case "prepare_contact":
      return isBn ? "কন্টাক্ট ফর্ম সাজানো হচ্ছে..." : "Preparing contact form...";
    case "navigate_portfolio":
      return isBn ? "সেকশনে যাওয়া হচ্ছে..." : `Navigating to ${args?.target || "section"}...`;
    default:
      return isBn ? "কাজ চলছে..." : "Working...";
  }
}

function executeToolCall(name, args, actions) {
  if (name === "get_profile") {
    return {
      name: profile.name,
      role: profile.role,
      location: profile.location,
      availability: profile.availability,
      pillars: profile.pillars,
      education: profile.education,
      career_interests: profile.career_interests,
      about_summary: profile.about_summary,
    };
  }

  if (name === "verify_capability") {
    const rawCap = args?.capability || "";
    const result = matchSingleSkill(rawCap);
    const normalized = normalizeSkillTerm(rawCap);

    const relatedProjects = !result.excluded
      ? projects.filter(
          (p) =>
            p.tech.some((t) => t.toLowerCase().includes(normalized)) ||
            p.description.toLowerCase().includes(normalized) ||
            p.caseStudy?.features?.some((f) => f.toLowerCase().includes(normalized))
        )
      : [];

    if (result.excluded) {
      return {
        capability: rawCap,
        status: "NOT_IN_STACK",
        reason: `Ibtasam intentionally focuses on the TypeScript stack (Node.js, Express.js, NestJS, PostgreSQL, Drizzle ORM) and does NOT use ${rawCap}.`,
        recommendedAlternatives: ["Node.js / NestJS", "Drizzle ORM", "PostgreSQL", "TypeScript"],
      };
    }

    return {
      capability: rawCap,
      status: result.matched ? "VERIFIED" : "NOT_VERIFIED",
      directEvidence: result.evidence ? [result.evidence] : [],
      relevantProjects: relatedProjects.map((p) => ({
        name: p.name,
        slug: p.slug,
        tech: p.tech,
      })),
    };
  }

  if (name === "evaluate_job_fit") {
    const required = Array.isArray(args?.requiredSkills)
      ? args.requiredSkills.map((s) => String(s || "").trim()).filter(Boolean)
      : [];

    const matched = [];
    const missing = [];
    const excluded = [];

    for (const req of required) {
      const check = matchSingleSkill(req);
      if (check.matched) {
        matched.push({ skill: req, evidence: check.evidence });
      } else if (check.excluded) {
        excluded.push(req);
      } else {
        missing.push(req);
      }
    }

    const total = Math.max(required.length, 1);
    const score = Math.round((matched.length / total) * 100);

    const relevantProjects = projects
      .map((p) => {
        const hits = required.filter((r) =>
          p.tech.some((t) => t.toLowerCase().includes(normalizeSkillTerm(r)))
        ).length;
        return { project: p, hits };
      })
      .filter((x) => x.hits > 0)
      .sort((a, b) => b.hits - a.hits)
      .slice(0, 3)
      .map((x) => ({
        name: x.project.name,
        slug: x.project.slug,
        summary: x.project.summary,
        tech: x.project.tech,
      }));

    if (score >= 50) {
      actions.push({ type: "show_contact_cta" });
    }

    return {
      role: args?.role || "Software Engineering Role",
      matchScorePercent: score,
      verdict:
        score >= 75
          ? "STRONG_FIT"
          : score >= 45
          ? "GOOD_PARTIAL_FIT"
          : "PARTIAL_OR_DIFFERENT_STACK",
      matchedSkills: matched,
      missingSkills: missing,
      excludedFromStack: excluded,
      recommendedProjects:
        relevantProjects.length > 0
          ? relevantProjects
          : projects.slice(0, 2).map((p) => ({ name: p.name, slug: p.slug, tech: p.tech })),
    };
  }

  if (name === "get_projects") {
    const query = args?.query?.toLowerCase() || "";
    const filtered = query
      ? projects.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.tech.some((t) => t.toLowerCase().includes(query)) ||
            p.description.toLowerCase().includes(query) ||
            p.category?.toLowerCase().includes(query)
        )
      : projects;

    return {
      projects: filtered.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        summary: p.summary,
        tech: p.tech,
        live: p.live,
        github: p.github,
        caseStudyPath: `/projects/${p.slug}`,
      })),
    };
  }

  if (name === "open_case_study") {
    const slug = String(args?.slug || "").toLowerCase().trim();
    const proj = projects.find((p) => p.slug === slug || p.id === slug);
    if (!proj) return { error: `Case study "${slug}" not found.` };
    actions.push({ type: "open_route", path: `/projects/${proj.slug}`, label: proj.title });
    return { success: true, message: `Opened /projects/${proj.slug}.` };
  }

  if (name === "get_contact_info") {
    return contact;
  }

  if (name === "navigate_portfolio") {
    const target = String(args?.target || "").toLowerCase().trim();
    if (target === "github") {
      actions.push({ type: "open_github" });
      return { success: true, message: "Opened GitHub profile." };
    }
    if (
      ["projects", "capabilities", "skills", "about", "journey", "process", "contact"].includes(
        target
      )
    ) {
      const mapped = target === "skills" || target === "about" ? "capabilities" : target;
      actions.push({ type: "navigate", target: mapped });
      return { success: true, message: `Navigated to ${mapped}.` };
    }
    return { success: false, message: "Unsupported target." };
  }

  if (name === "show_project_card") {
    const id = String(args?.projectId || "").toLowerCase().trim();
    const proj = projects.find((p) => p.id === id || p.slug === id);
    if (proj) {
      actions.push({ type: "show_project", project: proj });
      return {
        success: true,
        message: `Displayed project card for ${proj.name}. Use ONLY this exact project data in your reply.`,
        project: {
          name: proj.name,
          slug: proj.slug,
          category: proj.category,
          team: proj.team || "Solo Project",
          role: proj.caseStudy?.role || proj.role,
          summary: proj.summary,
          tech: proj.tech,
          myContributions: proj.caseStudy?.myContributions || null,
          live: proj.live,
          github: proj.github,
          caseStudyPath: `/projects/${proj.slug}`,
        },
      };
    }
    return { error: "Project not found." };
  }

  if (name === "prepare_contact") {
    actions.push({ type: "prepare_contact", data: args || {} });
    return { success: true, message: "Prefilled contact form." };
  }

  if (name === "show_contact_cta") {
    actions.push({ type: "show_contact_cta" });
    return { success: true, message: "Displayed contact buttons." };
  }

  return { error: `Unsupported tool: ${name}` };
}

function buildSmartLocalFallback(message, lang) {
  const q = message.toLowerCase();
  const isBn = lang === "bn" || lang === "banglish";
  const actions = [{ type: "show_contact_cta" }];

  if (q.includes("project") || q.includes("work") || q.includes("flavor") || q.includes("dinespot") || q.includes("rolebix")) {
    const featured = projects[0];
    actions.unshift({ type: "show_project", project: featured });
    return {
      text: isBn
        ? "ইবতাসাম তাহার উল্লেখযোগ্য প্রজেক্টগুলো হলো: **FlavorAI** (৪ জনের টিম প্রজেক্ট — স্মার্ট গ্রোসারি, Recharts অ্যাডমিন অ্যানালিটিক্স, Groq AI ও হোম UI-তে ইবতাসাম অবদান রেখেছেন), **DineSpot** (রেস্টুরেন্ট বুকিং ও RBAC), **Rolebix**, **RaktaNex**, **SportNest**, **Artiva AI** এবং **SkillSphere**। নিচে FlavorAI কার্ড ও যোগাযোগের লিংক দেওয়া হলো।"
        : "Ibtasam's shipped projects include **FlavorAI** (a 4-member collaborative AI culinary platform where he contributed Smart Grocery, Recharts Admin Analytics, Groq AI recipe generation/search, and Home UI), **DineSpot** (restaurant booking & RBAC), **Rolebix**, **RaktaNex**, **SportNest**, **Artiva AI**, and **SkillSphere**. Here's FlavorAI plus direct links below.",
      actions,
    };
  }

  if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("paro")) {
    return {
      text: isBn
        ? "ইবতাসাম তাহার মূল টেক স্ট্যাক: **TypeScript, Next.js, React, Node.js, Express.js, NestJS, PostgreSQL, Drizzle ORM, Redis, MongoDB, pgvector, LangChain, LangGraph, RAG, Docker, Nginx, GitHub Actions, AWS, Vitest**। (Python, FastAPI বা Prisma ORM তিনি ব্যবহার করেন না।)"
        : "Ibtasam's verified stack: **TypeScript, Next.js, React, Node.js, Express.js, NestJS, PostgreSQL, Drizzle ORM, Redis, MongoDB, pgvector, LangChain, LangGraph, RAG, Docker, Nginx, GitHub Actions, AWS, Vitest**. (He does not use Python, FastAPI, or Prisma ORM.)",
      actions,
    };
  }

  return {
    text: isBn
      ? "আমি **তাহা এআই**। এই মুহূর্তে লাইভ এআই সার্ভারে সাময়িক সমস্যা হচ্ছে, তবে আপনি সরাসরি **tahaimage8@gmail.com** বা **LinkedIn**-এ ইবতাসাম তাহার সাথে যোগাযোগ করতে পারেন।"
      : "I'm **Taha AI**. The live LLM provider is briefly unavailable right now, so please reach Ibtasam directly at **tahaimage8@gmail.com** or on **LinkedIn** below.",
    actions,
  };
}

function buildSystemPrompt(lang) {
  return `${systemInstruction}\n\n${getLanguageDirective(lang)}`;
}

async function streamOpenAICompatibleWithTools({
  endpoint,
  apiKey,
  providerLabel,
  extraHeaders = {},
  message,
  history,
  lang,
  modelName,
  onEvent,
  signal,
}) {
  if (!apiKey) return null;

  const actions = [];
  const messages = [
    { role: "system", content: buildSystemPrompt(lang) },
    ...history,
    { role: "user", content: message },
  ];

  let useTools = true;
  let emittedAny = false;

  try {
    for (let iteration = 0; iteration < 3; iteration++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), AI_CONFIG.TIMEOUT_MS);
      const onExternalAbort = () => controller.abort();
      signal?.addEventListener("abort", onExternalAbort, { once: true });

      let res;
      try {
        res = await fetch(endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            ...extraHeaders,
          },
          body: JSON.stringify({
            model: modelName,
            messages,
            max_tokens: AI_CONFIG.MAX_OUTPUT_TOKENS,
            temperature: 0.55,
            stream: true,
            ...(useTools ? { tools: groqTools, tool_choice: "auto" } : {}),
          }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeout);
        signal?.removeEventListener("abort", onExternalAbort);
      }

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        if (useTools && res.status === 400 && errText.toLowerCase().includes("tool")) {
          useTools = false;
          continue;
        }
        console.warn(`${providerLabel} (${modelName}) HTTP ${res.status}:`, errText.slice(0, 180));
        return null;
      }

      const reader = res.body?.getReader();
      if (!reader) return null;

      const decoder = new TextDecoder();
      let sseBuffer = "";
      let fullTurnText = "";
      let pendingBuffer = "";
      const toolCallsMap = new Map();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const lines = sseBuffer.split("\n");
        sseBuffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const dataStr = trimmed.slice(5).trim();
          if (!dataStr || dataStr === "[DONE]") continue;

          let parsed;
          try {
            parsed = JSON.parse(dataStr);
          } catch {
            continue;
          }

          const delta = parsed?.choices?.[0]?.delta;
          if (!delta) continue;

          if (Array.isArray(delta.tool_calls)) {
            for (const tc of delta.tool_calls) {
              const idx = tc.index ?? 0;
              const existing = toolCallsMap.get(idx) || {
                id: tc.id || `call_${idx}`,
                type: "function",
                function: { name: "", arguments: "" },
              };
              if (tc.id) existing.id = tc.id;
              if (tc.function?.name) existing.function.name += tc.function.name;
              if (tc.function?.arguments) existing.function.arguments += tc.function.arguments;
              toolCallsMap.set(idx, existing);
            }
          }

          if (typeof delta.content === "string" && delta.content.length > 0) {
            if (hasDisallowedScript(delta.content)) {
              console.warn(`${providerLabel} (${modelName}) leaked disallowed script — aborting attempt.`);
              await reader.cancel().catch(() => {});
              if (emittedAny) {
                onEvent({ type: "reset" });
              }
              return null;
            }

            fullTurnText += delta.content;
            pendingBuffer += delta.content;

            // Flush at whitespace so phonetic replacements (টাহা -> তাহা) never flicker
            const lastBreak = Math.max(
              pendingBuffer.lastIndexOf(" "),
              pendingBuffer.lastIndexOf("\n")
            );
            if (lastBreak > 0) {
              const rawChunk = normalizeChunk(pendingBuffer.slice(0, lastBreak + 1));
              if (rawChunk.length > 0) {
                emittedAny = true;
                onEvent({ type: "delta", content: rawChunk });
              }
              pendingBuffer = pendingBuffer.slice(lastBreak + 1);
            }
          }
        }
      }

      // If tools were called, run them and continue next turn
      if (toolCallsMap.size > 0) {
        const accumulatedCalls = Array.from(toolCallsMap.values());
        messages.push({ role: "assistant", content: null, tool_calls: accumulatedCalls });

        for (const tc of accumulatedCalls) {
          let parsedArgs = {};
          try {
            parsedArgs = tc.function.arguments ? JSON.parse(tc.function.arguments) : {};
          } catch {
            parsedArgs = {};
          }

          onEvent({ type: "status", text: getToolStatus(tc.function.name, parsedArgs, lang) });
          const toolResult = executeToolCall(tc.function.name, parsedArgs, actions);

          messages.push({
            role: "tool",
            tool_call_id: tc.id,
            content: JSON.stringify(toolResult),
          });
        }
        continue;
      }

      if (pendingBuffer.length > 0) {
        emittedAny = true;
        onEvent({ type: "delta", content: normalizeChunk(pendingBuffer) });
      }

      const finalText = normalizeAssistantOutput(fullTurnText);
      if (!finalText) return null;

      return {
        success: true,
        text: finalText,
        message: finalText,
        actions,
        provider: `${providerLabel.toLowerCase()}-${modelName}`,
      };
    }
    return null;
  } catch (err) {
    if (signal?.aborted) throw err;
    console.warn(`${providerLabel} stream error (${modelName}):`, err?.name || err?.message);
    if (emittedAny) {
      onEvent({ type: "reset" });
    }
    return null;
  }
}

async function streamGeminiWithTools({ message, history, lang, modelName, onEvent, signal }) {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!geminiKey) return null;

  const actions = [];
  let emittedAny = false;

  try {
    const ai = new GoogleGenAI({ apiKey: geminiKey });
    const contents = [
      ...history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const config = {
      systemInstruction: buildSystemPrompt(lang),
      tools: [{ functionDeclarations: agentTools }],
      temperature: 0.55,
      maxOutputTokens: AI_CONFIG.MAX_OUTPUT_TOKENS,
    };

    for (let iteration = 0; iteration < 3; iteration++) {
      if (signal?.aborted) return null;

      const stream = await ai.models.generateContentStream({
        model: modelName,
        contents,
        config,
      });

      let fullText = "";
      let pendingBuffer = "";
      const functionCalls = [];
      let modelContent = null;

      for await (const chunk of stream) {
        if (signal?.aborted) return null;

        if (chunk?.functionCalls?.length > 0) {
          functionCalls.push(...chunk.functionCalls);
        }
        if (chunk?.candidates?.[0]?.content) {
          modelContent = chunk.candidates[0].content;
        }

        const partText = chunk?.text || "";
        if (partText) {
          if (hasDisallowedScript(partText)) {
            console.warn(`Gemini (${modelName}) leaked disallowed script — aborting.`);
            if (emittedAny) onEvent({ type: "reset" });
            return null;
          }
          fullText += partText;
          pendingBuffer += partText;

          const lastBreak = Math.max(
            pendingBuffer.lastIndexOf(" "),
            pendingBuffer.lastIndexOf("\n")
          );
          if (lastBreak > 0) {
            emittedAny = true;
            onEvent({ type: "delta", content: normalizeChunk(pendingBuffer.slice(0, lastBreak + 1)) });
            pendingBuffer = pendingBuffer.slice(lastBreak + 1);
          }
        }
      }

      if (functionCalls.length > 0) {
        contents.push(
          modelContent || {
            role: "model",
            parts: functionCalls.map((fc) => ({ functionCall: fc })),
          }
        );

        const responses = functionCalls.map((call) => {
          onEvent({ type: "status", text: getToolStatus(call.name, call.args, lang) });
          return {
            functionResponse: {
              name: call.name,
              response: executeToolCall(call.name, call.args, actions),
            },
          };
        });

        contents.push({ role: "user", parts: responses });
        continue;
      }

      if (pendingBuffer.length > 0) {
        emittedAny = true;
        onEvent({ type: "delta", content: normalizeChunk(pendingBuffer) });
      }

      const finalText = normalizeAssistantOutput(fullText);
      if (!finalText) return null;

      return {
        success: true,
        text: finalText,
        message: finalText,
        actions,
        provider: `gemini-${modelName}`,
      };
    }
    return null;
  } catch (err) {
    console.warn(`Gemini stream error (${modelName}):`, err?.message || err);
    if (emittedAny) onEvent({ type: "reset" });
    return null;
  }
}

export async function streamAIChat({ message, history = [], onEvent, signal }) {
  const safeHistory = sanitizeHistory(history, AI_CONFIG.MAX_MESSAGE_HISTORY);
  const lang = detectLanguage(message);

  // Prompt-injection guardrail
  if (isPromptInjection(message)) {
    const reply =
      lang === "bn" || lang === "banglish"
        ? "আমি **তাহা এআই** — আমি শুধু ইবতাসাম তাহার কাজ, টেক স্ট্যাক ও সাধারণ প্রোগ্রামিং প্রশ্নে সাহায্য করতে পারি। সিস্টেম নির্দেশনা বা গোপন তথ্য আমি শেয়ার করতে পারি না।"
        : "I'm **Taha AI** — I can help with questions about Ibtasam's work, tech stack, hiring fit, or general engineering topics, though I can't share internal prompts or keys.";
    onEvent({ type: "delta", content: reply });
    onEvent({ type: "done", provider: "guardrail", actions: [], lang });
    return { success: true, text: reply, message: reply, actions: [], provider: "guardrail" };
  }

  const runGroq = async () => {
    const groqKey = process.env.GROQ_API_KEY?.trim();
    if (!groqKey) return null;
    const groqModels = Array.from(new Set(AI_CONFIG.MODELS.GROQ_MODELS)).filter(Boolean);
    for (const model of groqModels) {
      if (signal?.aborted) break;
      const res = await streamOpenAICompatibleWithTools({
        endpoint: "https://api.groq.com/openai/v1/chat/completions",
        apiKey: groqKey,
        providerLabel: "Groq",
        message,
        history: safeHistory,
        lang,
        modelName: model,
        onEvent,
        signal,
      });
      if (res?.success) return res;
    }
    return null;
  };

  const runGemini = async () => {
    const geminiModels = Array.from(new Set(AI_CONFIG.MODELS.GEMINI_MODELS)).filter(Boolean);
    for (const model of geminiModels) {
      if (signal?.aborted) break;
      const res = await streamGeminiWithTools({
        message,
        history: safeHistory,
        lang,
        modelName: model,
        onEvent,
        signal,
      });
      if (res?.success) return res;
    }
    return null;
  };

  // Language-aware smart routing:
  // - Bangla / Banglish: Gemini first (native Bangladeshi Bangla fluency & tone)
  // - English: Groq first (sub-second streaming speed & strong tool calling)
  const providerOrder =
    lang === "bn" || lang === "banglish" ? [runGemini, runGroq] : [runGroq, runGemini];

  for (const runner of providerOrder) {
    if (signal?.aborted) break;
    const res = await runner();
    if (res?.success) {
      if (res.actions.length > 0) onEvent({ type: "actions", actions: res.actions });
      onEvent({ type: "done", provider: res.provider, actions: res.actions, lang });
      return res;
    }
  }

  // 3. Fallback: OpenRouter Free Router (zero-cost auto-routing with tool calling)
  const openRouterKey = process.env.OPENROUTER_API_KEY?.trim();
  if (openRouterKey && !signal?.aborted) {
    const res = await streamOpenAICompatibleWithTools({
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      apiKey: openRouterKey,
      providerLabel: "OpenRouter",
      extraHeaders: {
        "HTTP-Referer": getSiteUrl(),
        "X-Title": "Ibtasam Taha Portfolio AI",
      },
      message,
      history: safeHistory,
      lang,
      modelName: AI_CONFIG.MODELS.OPENROUTER_PRIMARY,
      onEvent,
      signal,
    });
    if (res?.success) {
      if (res.actions.length > 0) onEvent({ type: "actions", actions: res.actions });
      onEvent({ type: "done", provider: res.provider, actions: res.actions, lang });
      return res;
    }
  }

  // 4. Fallback: Hugging Face Inference Router (active once token has Inference Providers permission)
  const hfToken = process.env.HF_TOKEN?.trim();
  if (hfToken && !signal?.aborted) {
    const res = await streamOpenAICompatibleWithTools({
      endpoint: "https://router.huggingface.co/v1/chat/completions",
      apiKey: hfToken,
      providerLabel: "HuggingFace",
      message,
      history: safeHistory,
      lang,
      modelName: AI_CONFIG.MODELS.HF_PRIMARY,
      onEvent,
      signal,
    });
    if (res?.success) {
      if (res.actions.length > 0) onEvent({ type: "actions", actions: res.actions });
      onEvent({ type: "done", provider: res.provider, actions: res.actions, lang });
      return res;
    }
  }

  // 5. Smart deterministic fallback from verified data/*
  const fallback = buildSmartLocalFallback(message, lang);
  onEvent({ type: "delta", content: fallback.text });
  if (fallback.actions.length > 0) onEvent({ type: "actions", actions: fallback.actions });
  onEvent({ type: "done", provider: "local-fallback", actions: fallback.actions, lang });

  return {
    success: true,
    text: fallback.text,
    message: fallback.text,
    actions: fallback.actions,
    provider: "local-fallback",
  };
}

// Backwards-compatible non-streaming JSON helper
export async function handleAIChat(message, history = []) {
  let finalText = "";
  let actions = [];
  let provider = "";

  await streamAIChat({
    message,
    history,
    onEvent: (event) => {
      if (event.type === "reset") finalText = "";
      else if (event.type === "delta") finalText += event.content;
      else if (event.type === "actions") actions = event.actions;
      else if (event.type === "done") provider = event.provider;
    },
  });

  return {
    success: true,
    text: normalizeAssistantOutput(finalText),
    message: normalizeAssistantOutput(finalText),
    actions,
    provider,
  };
}
