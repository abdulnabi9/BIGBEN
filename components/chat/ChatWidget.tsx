"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  Sparkles,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { ChatSuggestions } from "./ChatSuggestions";
import { ChatLeadModal } from "./ChatLeadModal";
import { ChatMessageItem } from "@/lib/ai/types";

const INITIAL_WELCOME: ChatMessageItem = {
  id: "welcome-1",
  role: "assistant",
  content: `Hello! Welcome to **BIGBEN Designs Limited**. I am your AI sales concierge.\n\nWhether you're looking for a **Next.js business website**, **cinematic AI video production**, an **interactive restaurant QR menu**, or **ATS executive CV design**, I'm here to help you explore our services and prepare a bespoke quote.\n\nWhat can we help you create?`,
  timestamp: "Just now",
  suggestedActions: [
    "Explore Turnkey Packages",
    "AI Video Production",
    "Do you print menus?",
    "Get a Bespoke Quote",
  ],
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>([INITIAL_WELCOME]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      // Autofocus input on desktop
      if (window.innerWidth >= 640) {
        inputRef.current?.focus();
      }
    }
  }, [isOpen, messages]);

  // Handle Escape key to close chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    if (text.length > 500) {
      setError("Message exceeds the maximum limit of 500 characters.");
      return;
    }

    setError(null);
    setInputValue("");

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const userMessage: ChatMessageItem = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: timeString,
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      // Prepare payload for server
      const payloadMessages = newHistory
        .filter((m) => m.role === "user" || m.role === "assistant")
        .slice(-10) // Keep last 10 messages for context
        .map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: payloadMessages,
          userContext: {
            currentPage: typeof window !== "undefined" ? window.location.pathname : "/",
            referrer: typeof document !== "undefined" ? document.referrer : undefined,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to process message.");
      }

      const assistantMessage: ChatMessageItem = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestedActions: data.suggestedActions,
        isLeadPrompt: data.isLeadPrompt,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (!isOpen) {
        setHasUnread(true);
      }
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or email hello@bigbendesigns.co.uk.";
      setError(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_WELCOME]);
    setError(null);
  };

  const handleLeadSuccess = (summary: string) => {
    setIsLeadModalOpen(false);
    const systemMessage: ChatMessageItem = {
      id: `lead-ack-${Date.now()}`,
      role: "assistant",
      content: summary,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, systemMessage]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <aside aria-label="Website Assistant">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={isOpen ? "Close AI sales concierge" : "Open BIGBEN AI sales concierge"}
          className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center group ${
            isOpen
              ? "bg-brand-navy border border-white/20 text-white rotate-90"
              : "bg-gradient-to-tr from-brand-royal via-brand-blue to-brand-orange text-white hover:scale-105 hover:shadow-brand-blue/30"
          }`}
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <div className="relative">
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
              {/* Pulsing online indicator */}
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-brand-black animate-pulse" />
              {hasUnread && (
                <span className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-brand-orange text-[9px] font-bold flex items-center justify-center text-white">
                  1
                </span>
              )}
            </div>
          )}
        </button>
      </aside>

      {/* Floating Chat Container / Mobile Bottom Drawer */}
      {isOpen && (
        <section
          ref={chatContainerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chat-widget-title"
          className="fixed inset-x-0 bottom-0 sm:inset-auto sm:bottom-24 sm:right-6 z-40 w-full sm:w-[420px] h-[86vh] sm:h-[590px] bg-[#080D1B]/95 backdrop-blur-2xl border border-white/10 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <header className="px-4 py-3 sm:py-3.5 bg-[#050505]/80 border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 id="chat-widget-title" className="text-sm font-bold text-white flex items-center gap-1.5">
                  BIGBEN AI Concierge
                </h2>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-azure" />
                  <span>Online • Instant Project Advice</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title="Restart conversation"
                aria-label="Restart conversation"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ChevronDown className="w-4 h-4 sm:hidden" />
                <X className="w-4 h-4 hidden sm:block" />
              </button>
            </div>
          </header>

          {/* Messages Scroll Area */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-4 focus:outline-none"
            tabIndex={0}
            role="log"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                role={msg.role}
                content={msg.content}
                timestamp={msg.timestamp}
                suggestedActions={msg.suggestedActions}
                isLeadPrompt={msg.isLeadPrompt}
                onSelectAction={(action) => handleSendMessage(action)}
                onOpenLeadForm={() => setIsLeadModalOpen(true)}
              />
            ))}

            {/* Starter Suggestion Pills (if only initial welcome message) */}
            {messages.length === 1 && (
              <ChatSuggestions onSelect={(prompt) => handleSendMessage(prompt)} />
            )}

            {/* Loading Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-400 px-2 py-1.5">
                <div className="flex items-center justify-center w-4 h-4 rounded-full bg-brand-blue text-white text-[9px] font-bold animate-spin">
                  <Loader2 className="w-3 h-3" />
                </div>
                <span>BIGBEN Concierge is typing...</span>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-2.5 rounded-xl bg-brand-red/10 border border-brand-red/25 text-red-200 text-xs flex items-start gap-2">
                <span>{error}</span>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-xs underline hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Privacy & Statutory Guard Banner */}
          <div className="px-3 py-1 bg-white/5 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-brand-azure" />
              Grounded AI • Privacy Protected
            </span>
            <span>hello@bigbendesigns.co.uk</span>
          </div>

          {/* Input Form Bar */}
          <footer className="p-3 bg-brand-black/95 border-t border-white/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about AI video, websites, packages..."
                  maxLength={500}
                  disabled={isLoading}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-azure text-xs disabled:opacity-50 pr-12"
                />
                {inputValue.length > 350 && (
                  <span className="absolute right-2.5 top-2.5 text-[10px] text-slate-400">
                    {500 - inputValue.length}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-brand-blue hover:bg-brand-royal disabled:opacity-40 text-white transition-all shadow-md shrink-0"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </footer>

          {/* Inline Qualified Lead Modal */}
          <ChatLeadModal
            isOpen={isLeadModalOpen}
            onClose={() => setIsLeadModalOpen(false)}
            onSuccess={handleLeadSuccess}
          />
        </section>
      )}
    </>
  );
}

