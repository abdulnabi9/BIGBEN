"use client";

import React from "react";
import { Sparkles, Package, Video, Utensils, HelpCircle } from "lucide-react";

interface ChatSuggestionsProps {
  onSelect: (prompt: string) => void;
}

const STARTER_PROMPTS = [
  {
    icon: Package,
    label: "Explore Turnkey Packages",
    prompt: "Can you explain your 4 turnkey packages and what's included?",
  },
  {
    icon: Video,
    label: "AI Video Production",
    prompt: "Tell me about your AI promotional videos and social media reels.",
  },
  {
    icon: Utensils,
    label: "Do you print menus?",
    prompt: "Do you supply physical printing for restaurant menus and cards?",
  },
  {
    icon: HelpCircle,
    label: "How do I get a quote?",
    prompt: "How can I get an accurate bespoke quotation for my project?",
  },
];

export function ChatSuggestions({ onSelect }: ChatSuggestionsProps) {
  return (
    <div className="space-y-2 my-2">
      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 px-1">
        <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
        <span>Suggested questions:</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {STARTER_PROMPTS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={() => onSelect(item.prompt)}
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 hover:bg-brand-blue/15 border border-white/10 hover:border-brand-azure/40 text-left transition-all text-xs text-slate-300 hover:text-white group"
            >
              <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-brand-blue/20 text-slate-400 group-hover:text-brand-orange transition-colors">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="font-medium line-clamp-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

