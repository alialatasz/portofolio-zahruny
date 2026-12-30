"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex h-9 items-center gap-2 border border-[#1B3B8C] bg-[#1B3B8C] px-4 font-mono text-[11px] font-medium tracking-[0.08em] text-[#F6F5F0] uppercase transition-colors hover:bg-[#F6F5F0] hover:text-[#1B3B8C] cursor-pointer rounded-[1px]"
    >
      <Printer className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
