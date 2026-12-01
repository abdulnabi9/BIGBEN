import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  isCompact?: boolean;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-8 sm:h-9 w-auto",
  md: "h-10 sm:h-11 w-auto",
  lg: "h-16 sm:h-20 md:h-24 w-auto",
};

export function BrandLogo({
  className,
  isCompact = false,
  size = "md",
  asLink = true,
  priority = false,
}: BrandLogoProps) {
  const effectiveSize = isCompact ? "sm" : size;

  const content = (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1.5 shadow-md ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-[1.02]",
        effectiveSize === "lg" && "rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_14px_40px_rgba(0,85,165,0.22)]",
        className
      )}
    >
      <Image
        src="/images/bigben-logo.png"
        alt="BIGBEN Designs Limited — Official Logo"
        width={1952}
        height={768}
        priority={priority}
        className={cn("object-contain select-none", SIZE_CLASSES[effectiveSize])}
      />
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      href="/"
      aria-label="BIGBEN Designs Limited Home"
      className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
    >
      {content}
    </Link>
  );
}
