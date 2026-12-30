"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

interface CaseStudyDrawerProps {
  children: ReactNode;
  slug: string;
  title: string;
}

export function CaseStudyDrawer({
  children,
  slug,
  title,
}: CaseStudyDrawerProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleCancel = (event: Event) => {
      event.preventDefault();
      router.back();
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => {
      document.body.style.overflow = originalOverflow;
      dialog.removeEventListener("cancel", handleCancel);
    };
  }, [router]);

  const handleClose = () => {
    router.back();
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      router.back();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Case study: ${title}`}
      onClick={handleBackdropClick}
      className="swiss-drawer fixed inset-0 m-0 ml-auto h-[100dvh] max-h-[100dvh] w-full max-w-5xl border-l border-[#111111] bg-[#F6F5F0] p-0 text-[#111111] shadow-none"
    >
      {/* Sticky Drawer Masthead */}
      <div className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-[#111111] bg-[#F6F5F0]/95 px-4 sm:px-8 backdrop-blur-md">
        <span className="truncate font-mono text-[11px] font-medium tracking-[0.1em] uppercase text-[#575652]">
          DRAWER / <span className="text-[#111111]">{title}</span>
        </span>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`/work/${slug}`}
            className="inline-flex h-8 items-center gap-1.5 border border-[#D4D2CA] bg-[#F6F5F0] px-2.5 font-mono text-[10px] tracking-[0.08em] text-[#111111] uppercase transition-colors hover:border-[#111111] hover:text-[#1B3B8C] rounded-[1px]"
          >
            <span className="hidden sm:inline">Full Page</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close case study drawer"
            className="inline-flex h-8 items-center gap-1.5 border border-[#111111] bg-[#111111] px-2.5 font-mono text-[10px] tracking-[0.08em] text-[#F6F5F0] uppercase transition-colors hover:bg-[#1B3B8C] hover:border-[#1B3B8C] cursor-pointer rounded-[1px]"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Case Study Content */}
      <div className="overflow-y-auto">{children}</div>
    </dialog>
  );
}
