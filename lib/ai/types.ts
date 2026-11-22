export type MessageRole = "system" | "user" | "assistant";

export interface ChatMessageItem {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  suggestedActions?: string[];
  isLeadPrompt?: boolean;
}

export interface ChatRequestPayload {
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
  conversationId?: string;
  userContext?: {
    currentPage?: string;
    referrer?: string;
  };
}

export interface ProviderResult {
  reply: string;
  suggestedActions?: string[];
  isLeadPrompt?: boolean;
  providerUsed: string;
}

export interface AIProvider {
  name: string;
  isAvailable(): boolean;
  generateResponse(
    messages: Array<{ role: MessageRole; content: string }>,
    context?: Record<string, unknown>
  ): Promise<ProviderResult>;
}

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  service: string;
  description: string;
  budget?: string;
  timeline?: string;
  consent: boolean;
  botCatch?: string;
  conversationId?: string;
}

export interface RateLimitStatus {
  success: boolean;
  remaining: number;
  reset: number;
  error?: string;
}

