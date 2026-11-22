import { NextRequest, NextResponse } from "next/server";
import { chatLeadSchema } from "@/lib/validation/chat-schema";
import { checkRateLimit, redactPII } from "@/lib/ai/rate-limiter";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting for Lead Submissions (5 in prod, 50 in dev/testing)
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
    const leadLimit = process.env.NODE_ENV === "production" && process.env.UPSTASH_REDIS_REST_URL ? 5 : 50;
    const rateLimit = await checkRateLimit(`lead:${ip}`, leadLimit, 600);

    if (!rateLimit.success) {
      return NextResponse.json(
        { error: "Too many enquiries submitted. Please wait before sending another." },
        { status: 429 }
      );
    }

    // 2. Body Parsing & Zod Validation
    const body = await req.json();
    const parseResult = chatLeadSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // 3. Spam Honeypot Protection
    if (data.botCatch && data.botCatch.length > 0) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }

    // 4. Generate Unique Lead Reference ID
    const refCode = `BBD-AI-${Math.floor(100000 + Math.random() * 900000)}`;

    // 5. Redacted Audit Log (Protects Customer PII in production logs)
    const safeSummary = `New AI Chatbot Lead [${refCode}] — Service: ${data.service} | Client: ${redactPII(data.name)} (${redactPII(data.email)})`;
    console.info(safeSummary);

    // 6. Resend Email Dispatch (if key configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail =
      process.env.CONTACT_NOTIFICATION_EMAIL || "hello@bigbendesigns.co.uk";

    if (resendApiKey && resendApiKey !== "re_your_api_key_here") {
      try {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "BIGBEN AI Assistant <onboarding@resend.dev>",
          to: [notificationEmail],
          replyTo: data.email,
          subject: `[AI Chat Enquiry: ${refCode}] ${data.name} — ${data.service}`,
          text: `
NEW AI CHATBOT ENQUIRY — BIGBEN DESIGNS LIMITED
Reference Code: ${refCode}

CLIENT DETAILS:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone || "Not provided"}

PROJECT SCOPE:
- Target Service / Package: ${data.service}
- Description:
${data.description}

ADDITIONAL PREFERENCES:
- Target Budget: ${data.budget || "To be discussed"}
- Preferred Delivery Date: ${data.timeline || "Flexible"}
- Marketing / Data Consent: Agreed to privacy policy and enquiry processing.

Submission Source: Floating AI Website Concierge
Timestamp: ${new Date().toISOString()}
          `.trim(),
        });
      } catch (emailError) {
        // Log safe message without customer PII
        console.warn("Failed to dispatch Resend lead notification email");
      }
    }

    return NextResponse.json(
      {
        success: true,
        referenceId: refCode,
        message: `Thank you, ${data.name}! Your enquiry has been received. Our team will review your brief and contact you shortly.`,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please contact hello@bigbendesigns.co.uk directly." },
      { status: 500 }
    );
  }
}
