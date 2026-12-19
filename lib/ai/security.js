import { AI_CONFIG } from "./config";

const globalRateLimiter = global.rateLimiter || new Map();
if (process.env.NODE_ENV !== "production") {
  global.rateLimiter = globalRateLimiter;
}

if (!global.rateLimiterCleanupScheduled) {
  global.rateLimiterCleanupScheduled = true;
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of globalRateLimiter.entries()) {
      record.minute = record.minute.filter((ts) => now - ts < 60 * 1000);
      if (record.minute.length === 0) {
        globalRateLimiter.delete(ip);
      }
    }
  }, 5 * 60 * 1000);
}

async function checkUpstashRateLimit(ip) {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  try {
    const key = `taha-ai:rl:${ip}`;
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, 60, "NX"],
      ]),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const count = Number(data?.[0]?.result || 0);
    if (count > AI_CONFIG.RATE_LIMITS.MAX_REQUESTS_PER_MINUTE) {
      return {
        success: false,
        message: "You're sending messages a little too quickly. Please wait a moment and try again.",
      };
    }
    return { success: true };
  } catch {
    return null;
  }
}

export async function checkRateLimit(ip) {
  const redisResult = await checkUpstashRateLimit(ip);
  if (redisResult) return redisResult;

  const now = Date.now();
  const minuteWindow = 60 * 1000;

  if (!globalRateLimiter.has(ip)) {
    globalRateLimiter.set(ip, { minute: [now] });
    return { success: true };
  }

  const record = globalRateLimiter.get(ip);
  record.minute = record.minute.filter((ts) => now - ts < minuteWindow);

  if (record.minute.length >= AI_CONFIG.RATE_LIMITS.MAX_REQUESTS_PER_MINUTE) {
    return {
      success: false,
      message: "You're sending messages a little too quickly. Please wait a moment and try again.",
    };
  }

  record.minute.push(now);
  return { success: true };
}

export function validateMessage(message) {
  if (!message || typeof message !== "string") {
    return { isValid: false, error: "Invalid message format." };
  }

  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return { isValid: false, error: "Message cannot be empty." };
  }

  if (trimmed.length > 1500) {
    return {
      isValid: false,
      error: "Message is too long. Please keep it under 1500 characters.",
    };
  }

  return { isValid: true, sanitizedMessage: trimmed };
}
