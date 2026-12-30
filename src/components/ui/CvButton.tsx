"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

interface CvButtonProps {
  cvPath: string;
  label?: string;
  className?: string;
  variant?: "header" | "link";
}

export function CvButton({
  cvPath,
  label = "CV.PDF",
  className = "",
  variant = "header",
}: CvButtonProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);

  const handleClick = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await fetch(cvPath, { method: "HEAD" });
      if (res.ok) {
        window.open(cvPath, "_blank", "noopener,noreferrer");
        return;
      }
    } catch {
      // Fallback cleanly to printable Swiss Web CV route
    } finally {
      setChecking(false);
    }
    router.push("/cv");
  };

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`group inline-flex min-h-[44px] items-center justify-between gap-4 border-b border-[#D4D2CA] py-3 text-left transition-colors hover:border-[#111111] cursor-pointer ${className}`}
      >
        <span className="text-base font-medium text-[#111111] group-hover:text-[#1B3B8C] transition-colors">
          {label}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#575652]">
          {checking ? "OPENING..." : "PDF / WEB CV"}
          <ArrowUpRight
            className="h-4 w-4 text-[#111111] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1B3B8C]"
            strokeWidth={1.5}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={checking}
      className={`inline-flex h-8 items-center gap-1.5 border border-[#111111] bg-[#F6F5F0] px-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors duration-200 hover:bg-[#1B3B8C] hover:border-[#1B3B8C] hover:text-[#F6F5F0] cursor-pointer rounded-[1px] disabled:opacity-60 ${className}`}
    >
      <span>{checking ? "..." : label}</span>
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
    </button>
  );
}
