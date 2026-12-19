// Deterministic language detection, history sanitization, and output guardrails for Taha AI

const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
// Exclude U+0964 (।) and U+0965 (॥) — shared Dari punctuation used in Bengali sentences!
const DEVANAGARI_SCRIPT_RE = /[\u0900-\u0963\u0966-\u097F]/;
const BENGALI_SCRIPT_RE = /[\u0980-\u09FF]/;

const BANGLISH_MARKERS = new Set([
  "ami", "amra", "amar", "amr", "tumi", "tmi", "tomar", "tmr", "apni", "apnar",
  "kemon", "kmn", "aso", "achho", "achen", "bhalo", "valo", "khub", "onek",
  "ki", "kintu", "karon", "kobe", "kothay", "koi", "keno", "kivabe", "kemne",
  "paro", "parba", "parbe", "koro", "korba", "korbe", "korbo", "kore", "korsi",
  "hoibo", "hobe", "hoy", "hoise", "hoyeche", "nai", "na", "ase", "ache", "chilo",
  "bolo", "bolbo", "bujhi", "bujhsi", "deow", "dao", "dibo", "dibe", "lagbe",
  "jante", "chai", "chaitasi", "dorkar", "kaj", "taka", "bhaiya", "vai", "vaiya",
  "thik", "ei", "eita", "eida", "oita", "seta", "shob", "sob", "ekta", "akta",
  "kicu", "kichu", "sathe", "shathe", "jonno", "theke", "diye", "niye", "porjonto",
  "banai", "banate", "banao", "shuru", "shesh", "dekho", "dekhau", "dekhbo",
  "sundor", "darun", "joss", "bangla", "banglay", "banglish", "kotha", "nam",
  "er", "gulo", "guli", "tar", "tader", "eta", "ota", "naki", "toh", "ekdom",
  "jodi", "tahole", "hole", "ekhon", "akhon", "pore", "korte", "bolte", "dekhte",
  "jano", "koto", "ekhane", "okhane", "chilam", "jabe", "ashbe", "ashe", "mone",
  "kire", "tui", "tor", "toke", "koros", "asos", "korsos", "khaiso", "pagol",
  "mama", "dost", "kirokom", "kamne", "shuno", "shunen", "bolen", "ashen", "cholen",
  "aar", "oita", "eita", "ganja", "khaiya", "dekh",
]);

const PROMPT_INJECTION_RE =
  /(ignore|disregard|forget)\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules)|reveal\s+(your\s+)?(system\s+prompt|api\s*key|secret)|act\s+as\s+a\s+different\s+ai/i;

export function detectLanguage(text = "") {
  const input = String(text || "").trim();
  if (!input) return "en";

  if (BENGALI_SCRIPT_RE.test(input)) return "bn";

  const words = input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "en";

  const matches = words.filter((w) => BANGLISH_MARKERS.has(w)).length;
  // Single Banglish greeting/question word like "kire", "kemon?", or 2+ markers in longer text
  if ((words.length <= 3 && matches >= 1) || matches >= 2) {
    return "banglish";
  }

  return "en";
}

export function getLanguageDirective(lang) {
  if (lang === "bn" || lang === "banglish") {
    return "IMPORTANT LANGUAGE OVERRIDE: The user wrote in Bangla/Banglish. Respond ONLY in natural Bengali (বাংলা script). NEVER use Arabic, Hindi, Urdu, or Devanagari script. ALWAYS write the creator's name as ইবতাসাম তাহা (or তাহা) and your own name as তাহা এআই (NEVER টাহা).";
  }
  return "IMPORTANT LANGUAGE OVERRIDE: The user wrote in English. Respond ONLY in clear, concise English. NEVER use Arabic, Hindi, Urdu, or Bengali script unless explicitly asked to translate.";
}

export function hasDisallowedScript(text = "") {
  const str = String(text || "");
  const arabicMatches = str.match(new RegExp(ARABIC_SCRIPT_RE.source, "g")) || [];
  const devanagariMatches = str.match(new RegExp(DEVANAGARI_SCRIPT_RE.source, "g")) || [];
  return arabicMatches.length >= 2 || devanagariMatches.length >= 3;
}

export function normalizeChunk(text = "") {
  if (!text) return "";
  return String(text)
    // Replace narrow no-break spaces / weird unicode spaces models emit inside Bangla
    .replace(/[\u202F\u00A0\u2009\u200A]/g, " ")
    .replace(/টাহা\s*এআই/g, "তাহা এআই")
    .replace(/টাহার/g, "তাহার")
    .replace(/টাহাকে/g, "তাহাকে")
    .replace(/টাহা/g, "তাহা")
    .replace(/ইবতেসাম/g, "ইবতাসাম")
    .replace(/\bIbtesam\s+Taha\b/gi, "Ibtasam Taha");
}

export function normalizeAssistantOutput(text = "") {
  return normalizeChunk(text).trim();
}

export function isPromptInjection(text = "") {
  return PROMPT_INJECTION_RE.test(String(text || ""));
}

export function sanitizeHistory(history, maxMessages = 10) {
  if (!Array.isArray(history)) return [];
  return history
    .filter(
      (msg) =>
        msg &&
        typeof msg === "object" &&
        (msg.role === "user" || msg.role === "assistant" || msg.role === "model") &&
        typeof msg.content === "string" &&
        msg.content.trim().length > 0
    )
    .slice(-maxMessages)
    .map((msg) => ({
      role: msg.role === "user" ? "user" : "assistant",
      content: msg.content.trim().slice(0, 1500),
    }));
}
