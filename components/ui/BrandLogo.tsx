import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  isCompact?: boolean;
}

export function BrandLogo({ className, isCompact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md px-1 py-0.5", className)}
    >
      <div className="flex flex-col">
        <div className="flex items-center tracking-tight font-extrabold text-white text-xl sm:text-2xl leading-none">
          <span>BIGBEN</span>
          <span className="w-2 h-2 rounded-full bg-brand-orange ml-1 inline-block animate-pulse" aria-hidden="true" />
        </div>
        {!isCompact && (
          <span className="text-[10px] uppercase tracking-[0.28em] text-slate-400 font-semibold mt-0.5 group-hover:text-brand-orange transition-colors">
            DESIGNS LIMITED
          </span>
        )}
      </div>
    </Link>
  );
}
