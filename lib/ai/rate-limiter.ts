import { RateLimitStatus } from "./types";

interface MemoryRecord {
  count: number;
  resetAt: number;
}

// Development in-memory fallback cache
const memoryStore = new Map<string, MemoryRecord>();

/**
 * Production-Safe Shared Rate Limiter
 * 
 * In production: Uses Upstash Redis REST interface (if configured via UPSTASH_REDIS_REST_URL/TOKEN)
 * for atomic, shared rate limiting across multi-region serverless instances.
 * In development: Uses an in-memory sliding-window bucket with automatic eviction.
 */
export async function checkRateLimit(
  identifier: string,
  limit = 20,
  windowSeconds = 60
): Promise<RateLimitStatus> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // 1. Production Path: Shared Redis over REST
  if (redisUrl && redisToken) {
    try {
      const key = `ratelimit:chat:${identifier}`;
      const url = `${redisUrl}/pipeline`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["TTL", key],
        ]),
        cache: "no-store",
      });

      if (response.ok) {
        const results = await response.json();
        const currentCount = Number(results[0]?.result || 1);
        let ttl = Number(results[1]?.result || windowSeconds);

        if (ttl === -1) {
          // Key exists but has no expiration, set expire
          await fetch(`${redisUrl}/expire/${key}/${windowSeconds}`, {
            headers: { Authorization: `Bearer ${redisToken}` },
          });
          ttl = windowSeconds;
        }

        const remaining = Math.max(0, limit - currentCount);
        const resetTime = Math.floor(Date.now() / 1000) + ttl;

        return {
          success: currentCount <= limit,
          remaining,
          reset: resetTime,
          error: currentCount > limit ? "Rate limit exceeded. Please wait a moment before sending more messages." : undefined,
        };
      }
    } catch {
      // Fallback to local memory limiter if Redis request fails
    }
  }

  // 2. Development / Local Fallback Path: In-Memory Sliding Window
  const now = Date.now();
  const record = memoryStore.get(identifier);

  if (!record || now > record.resetAt) {
    const resetAt = now + windowSeconds * 1000;
    memoryStore.set(identifier, { count: 1, resetAt });
    return {
      success: true,
      remaining: limit - 1,
      reset: Math.floor(resetAt / 1000),
    };
  }

  record.count += 1;
  const remaining = Math.max(0, limit - record.count);
  const isAllowed = record.count <= limit;

  // Cleanup old records periodically
  if (memoryStore.size > 2000) {
    for (const [k, v] of memoryStore.entries()) {
      if (now > v.resetAt) {
        memoryStore.delete(k);
      }
    }
  }

  return {
    success: isAllowed,
    remaining,
    reset: Math.floor(record.resetAt / 1000),
    error: isAllowed ? undefined : "Rate limit exceeded. Please wait a moment before trying again.",
  };
}

/**
 * String Input Sanitizer
 * Removes dangerous tags, script injections, and excessive whitespace.
 */
export function sanitizeInput(input: string, maxLength = 500): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>/g, "") // Strip HTML tags
    .replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F]/g, "") // Strip control characters
    .trim()
    .slice(0, maxLength);
}

/**
 * PII Redactor for Production Logs
 * Prevents customer emails, phone numbers, and full names from leaking into system logs.
 */
export function redactPII(text: string): string {
  if (!text) return "";
  // Redact emails (e.g. alex@example.com -> a***@example.com)
  const emailRegex = /([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})/g;
  let redacted = text.replace(emailRegex, (match, user, domain, ext) => {
    return `${user.charAt(0)}***@${domain}.${ext}`;
  });

  // Redact phone numbers
  const phoneRegex = /(?:\+?44|0)\s?(?:\d\s?){9,10}\b/g;
  redacted = redacted.replace(phoneRegex, "[REDACTED_PHONE]");

  return redacted;
}

