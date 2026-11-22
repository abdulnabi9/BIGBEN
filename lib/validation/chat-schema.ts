import { z } from "zod";

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(500, "Message is too long (maximum 500 characters)"),
});

export const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1, "At least one message is required")
    .max(20, "Conversation history is limited to 20 messages"),
  conversationId: z.string().optional(),
  userContext: z
    .object({
      currentPage: z.string().optional(),
      referrer: z.string().optional(),
    })
    .optional(),
});

export const chatLeadSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name cannot exceed 80 characters")
    .trim(),
  email: z
    .string()
    .email("Please provide a valid email address")
    .max(100, "Email cannot exceed 100 characters")
    .toLowerCase()
    .trim(),
  phone: z
    .string()
    .max(30, "Phone number cannot exceed 30 characters")
    .optional()
    .or(z.literal("")),
  service: z
    .string()
    .min(2, "Please select or describe a service")
    .max(120, "Service name is too long")
    .trim(),
  description: z
    .string()
    .min(10, "Please provide at least a brief 10-character description of your project")
    .max(1000, "Description cannot exceed 1000 characters")
    .trim(),
  budget: z.string().max(80).optional().or(z.literal("")),
  timeline: z.string().max(80).optional().or(z.literal("")),
  consent: z
    .boolean()
    .refine((val) => val === true, "Consent to process your enquiry is required"),
  botCatch: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  conversationId: z.string().optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatLeadSubmission = z.infer<typeof chatLeadSchema>;
