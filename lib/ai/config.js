export const AI_CONFIG = {
  MODELS: {
    GROQ_MODELS: [
      process.env.GROQ_MODEL?.trim(),
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
    ].filter(Boolean),
    GEMINI_MODELS: [
      "gemini-3.5-flash-lite",
      process.env.GEMINI_MODEL?.trim(),
      process.env.GEMINI_FALLBACK_MODEL?.trim(),
      "gemini-flash-lite-latest",
      "gemini-3.1-flash-lite",
    ].filter(Boolean),
    OPENROUTER_PRIMARY: process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
    HF_PRIMARY: process.env.HF_MODEL?.trim() || "meta-llama/Llama-3.1-8B-Instruct:fastest",
  },

  RATE_LIMITS: {
    MAX_REQUESTS_PER_MINUTE: 15,
  },

  TIMEOUT_MS: 10000,
  MAX_OUTPUT_TOKENS: 1200,
  MAX_MESSAGE_HISTORY: 10,
};
