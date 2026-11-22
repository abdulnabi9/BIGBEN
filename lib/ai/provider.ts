import { AIProvider, MessageRole, ProviderResult } from "./types";
import { MockAIProvider } from "./mock-provider";
import { generateSystemPrompt } from "./prompt-templates";

/**
 * Google Gemini Provider via Server-Side REST
 * Keeps credentials exclusively on the server without leaking API keys to the client.
 */
class GeminiProvider implements AIProvider {
  name = "GeminiProvider";
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model = "gemini-1.5-flash") {
    this.apiKey = apiKey;
    this.model = model;
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey && this.apiKey.length > 5);
  }

  async generateResponse(
    messages: Array<{ role: MessageRole; content: string }>
  ): Promise<ProviderResult> {
    const systemPrompt = generateSystemPrompt();
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;

    // Map conversation to Gemini contents format
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 600,
        },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const replyText =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Thank you for contacting BIGBEN Designs. How may I assist your business today?";

    return {
      reply: replyText.trim(),
      suggestedActions: [
        "Request a Bespoke Quote",
        "View Turnkey Packages",
        "Ask about AI Video",
      ],
      isLeadPrompt: replyText.toLowerCase().includes("quote") || replyText.toLowerCase().includes("enquiry"),
      providerUsed: this.name,
    };
  }
}

/**
 * OpenAI Provider via Server-Side REST
 */
class OpenAIProvider implements AIProvider {
  name = "OpenAIProvider";
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model = "gpt-4o-mini") {
    this.apiKey = apiKey;
    this.model = model;
  }

  isAvailable(): boolean {
    return Boolean(this.apiKey && this.apiKey.length > 5);
  }

  async generateResponse(
    messages: Array<{ role: MessageRole; content: string }>
  ): Promise<ProviderResult> {
    const systemPrompt = generateSystemPrompt();
    const endpoint = "https://api.openai.com/v1/chat/completions";

    const formattedMessages = [
      { role: "system", content: systemPrompt },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ];

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: this.model,
        messages: formattedMessages,
        temperature: 0.3,
        max_tokens: 600,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenAI API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const replyText =
      data.choices?.[0]?.message?.content ||
      "Thank you for contacting BIGBEN Designs. How may I assist your project?";

    return {
      reply: replyText.trim(),
      suggestedActions: [
        "Request a Bespoke Quote",
        "Explore Packages",
        "Contact Team",
      ],
      isLeadPrompt: replyText.toLowerCase().includes("quote") || replyText.toLowerCase().includes("enquiry"),
      providerUsed: this.name,
    };
  }
}

/**
 * Pluggable AI Provider Factory
 * Automatically selects the configured provider with zero-downtime fallback to MockAIProvider.
 */
export function getAIProvider(): AIProvider {
  const chosenProvider = (process.env.AI_PROVIDER || "auto").toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (chosenProvider === "gemini" && geminiKey) {
    return new GeminiProvider(geminiKey);
  }

  if (chosenProvider === "openai" && openaiKey) {
    return new OpenAIProvider(openaiKey);
  }

  if (chosenProvider === "auto") {
    if (geminiKey && geminiKey !== "your_gemini_api_key_here") {
      return new GeminiProvider(geminiKey);
    }
    if (openaiKey && openaiKey !== "your_openai_api_key_here") {
      return new OpenAIProvider(openaiKey);
    }
  }

  // Default to robust Mock provider for development, tests, or when API keys are absent
  return new MockAIProvider();
}

/**
 * Executes response generation with automatic multi-tier fallback
 */
export async function generateAIResponseSafe(
  messages: Array<{ role: MessageRole; content: string }>,
  context?: Record<string, unknown>
): Promise<ProviderResult> {
  const primaryProvider = getAIProvider();

  try {
    return await primaryProvider.generateResponse(messages, context);
  } catch (error) {
    // If external API fails, fallback to MockAIProvider gracefully
    const fallback = new MockAIProvider();
    const fallbackResult = await fallback.generateResponse(messages);
    return {
      ...fallbackResult,
      providerUsed: `${fallback.name} (Graceful Fallback from ${primaryProvider.name})`,
    };
  }
}

