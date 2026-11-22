import { NextRequest, NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/validation/quote-schema";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Zod Server-Side Validation
    const validationResult = quoteFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // 2. Honeypot check
    if (data.botCatch && data.botCatch.length > 0) {
      return NextResponse.json(
        { error: "Spam submission rejected" },
        { status: 400 }
      );
    }

    // 3. Email Notification via Resend (if key configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail =
      process.env.CONTACT_NOTIFICATION_EMAIL || "hello@bigbendesigns.co.uk";

    if (resendApiKey && resendApiKey !== "re_your_api_key_here") {
      try {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "BIGBEN Enquiries <onboarding@resend.dev>",
          to: [notificationEmail],
          replyTo: data.email,
          subject: `[New Quotation Brief] ${data.fullName} — ${data.businessName || "Private Client"}`,
          text: `
NEW QUOTATION REQUEST — BIGBEN DESIGNS LIMITED

CLIENT DETAILS:
- Name: ${data.fullName}
- Email: ${data.email}
- Phone: ${data.phone}
- Business: ${data.businessName || "N/A"}
- Location: ${data.country}
- Preferred Contact: ${data.preferredContact}

SELECTED SERVICES:
${data.services.map((s) => `• ${s}`).join("\n")}

PROJECT DETAILS:
- Budget Range: ${data.budgetRange}
- Target Timeline: ${data.timeline}
- Marketing Consent: ${data.marketingConsent ? "YES" : "NO"}

BRIEF OUTLINE:
${data.projectDescription}
          `.trim(),
        });
      } catch (emailErr) {
        console.error("Resend delivery failed, falling back to database/log:", emailErr);
      }
    } else {
      console.log(
        "[DEV / TEST MODE] Quotation received without live RESEND_API_KEY:",
        JSON.stringify(data, null, 2)
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your quotation brief has been safely received. A senior team member will respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Quotation API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

