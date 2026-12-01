"use client";

import React from "react";
import { Sparkles, User, ExternalLink } from "lucide-react";
import Link from "next/link";

interface ChatMessageProps {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
  suggestedActions?: string[];
  isLeadPrompt?: boolean;
  onSelectAction?: (action: string) => void;
  onOpenLeadForm?: () => void;
}

export function ChatMessage({
  role,
  content,
  timestamp,
  suggestedActions,
  isLeadPrompt,
  onSelectAction,
  onOpenLeadForm,
}: ChatMessageProps) {
  const isAssistant = role === "assistant";

  // Simple parser for bold text and linebreaks
  const renderFormattedText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lineIdx) => {
      // Split on **bold**
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={lineIdx} className="block min-h-[1.25rem]">
          {parts.map((part, partIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <strong key={partIdx} className="font-semibold text-white">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <div
      className={`flex flex-col gap-1.5 ${
        isAssistant ? "items-start" : "items-end"
      }`}
    >
      <div className="flex items-center gap-2 text-xs text-slate-400 px-1">
        {isAssistant ? (
          <>
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-gradient-to-tr from-brand-royal to-brand-orange text-white text-[9px] font-bold">
              AI
            </span>
            <span className="font-medium text-slate-300">BIGBEN Concierge</span>
          </>
        ) : (
          <>
            <span className="font-medium text-slate-400">You</span>
            <User className="w-3.5 h-3.5 text-slate-400" />
          </>
        )}
        {timestamp && <span className="text-[10px] text-slate-500">• {timestamp}</span>}
      </div>

      <div
        className={`max-w-[88%] sm:max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isAssistant
            ? "bg-brand-navy text-slate-200 border border-white/10 rounded-tl-sm shadow-md"
            : "bg-brand-royal text-white rounded-tr-sm shadow-md"
        }`}
      >
        <div className="space-y-1">{renderFormattedText(content)}</div>

        {/* Lead prompt action link */}
        {isAssistant && isLeadPrompt && onOpenLeadForm && (
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
            <button
              onClick={onOpenLeadForm}
              className="px-3.5 py-1.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Submit Project Enquiry
            </button>
            <Link
              href="/contact"
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium transition-colors flex items-center gap-1 border border-white/10"
            >
              Open 4-Step Wizard
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Suggested Follow-up Actions */}
      {isAssistant && suggestedActions && suggestedActions.length > 0 && onSelectAction && (
        <div className="flex flex-wrap gap-1.5 mt-1 max-w-[95%]">
          {suggestedActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => onSelectAction(action)}
              className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-blue/20 hover:border-brand-azure/50 text-slate-300 hover:text-white text-xs border border-white/10 transition-all text-left"
            >
              {action}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

