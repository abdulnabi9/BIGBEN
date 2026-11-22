import { NextRequest, NextResponse } from "next/server";
import { chatRequestSchema } from "@/lib/validation/chat-schema";
import { checkRateLimit, sanitizeInput } from "@/lib/ai/rate-limiter";
import { generateAIResponseSafe } from "@/lib/ai/provider";

export async function POST(req: NextRequest) {
  try {
    // 1. Client Identifier & Rate Limiting
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
    const rateLimit = await checkRateLimit(ip, 25, 60);

    if (!rateLimit.success) {
      return NextResponse.json(
        { error: rateLimit.error || "Rate limit exceeded. Please try again shortly." },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(rateLimit.reset),
          },
        }
      );
    }

    // 2. Body Parsing & Zod Validation
    const body = await req.json();
    const parseResult = chatRequestSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Invalid request payload",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { messages, userContext } = parseResult.data;

    // 3. Input Sanitization
    const sanitizedMessages = messages.map((m) => ({
      role: m.role,
      content: sanitizeInput(m.content, 500),
    }));

    // 4. Generate Response via Pluggable Safe AI Engine
    const result = await generateAIResponseSafe(sanitizedMessages, userContext);

    return NextResponse.json(
      {
        reply: result.reply,
        suggestedActions: result.suggestedActions || [],
        isLeadPrompt: Boolean(result.isLeadPrompt),
        provider: result.providerUsed,
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Remaining": String(rateLimit.remaining),
          "X-RateLimit-Reset": String(rateLimit.reset),
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "An unexpected error occurred while processing your message. Please try again or email hello@bigbendesigns.co.uk.",
      },
      { status: 500 }
    );
  }
}

