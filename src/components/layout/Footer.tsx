import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LiveWibClock } from "@/components/ui/LiveWibClock";

export function Footer() {
  return (
    <footer className="site-footer border-t border-[#111111] bg-[#F6F5F0]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4 font-mono text-[11px] tracking-[0.06em] text-[#575652] uppercase">
          <span className="text-[#111111] font-medium">
            {portfolioData.footer.copyright}
          </span>
          <span className="hidden sm:inline text-[#D4D2CA]" aria-hidden="true">
            |
          </span>
          <span>{portfolioData.footer.locationLine}</span>
        </div>

        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <LiveWibClock className="text-[11px] tracking-[0.08em] text-[#111111]" />
          <Link
            href="#top"
            className="group inline-flex min-h-[36px] items-center gap-1.5 border border-[#D4D2CA] px-3 font-mono text-[11px] tracking-[0.08em] text-[#111111] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F6F5F0] rounded-[1px]"
          >
            <span>Back to Top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
