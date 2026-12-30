import { HairlineRule, Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  meta?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  meta,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center justify-between gap-4 pb-3 font-mono text-[11px] tracking-[0.12em] text-[#575652] uppercase">
        <span>
          <span className="text-[#111111] font-medium">{index}</span>
          <span className="mx-2 text-[#D4D2CA]">/</span>
          {eyebrow}
        </span>
        {meta ? <span className="hidden sm:inline">{meta}</span> : null}
      </div>
      <HairlineRule tone="ink" />
      <Reveal className="pt-6 md:pt-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.035em] leading-[1.02] text-[#111111]">
            {title}
          </h2>
          {meta ? (
            <p className="sm:hidden font-mono text-[11px] tracking-[0.1em] text-[#575652] uppercase">
              {meta}
            </p>
          ) : null}
        </div>
      </Reveal>
    </div>
  );
}
