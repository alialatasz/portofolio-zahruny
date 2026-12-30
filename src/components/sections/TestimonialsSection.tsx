import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialsSection() {
  if (!portfolioData.showTestimonials || portfolioData.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="border-b border-[#D4D2CA] bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="WORDS FROM COLLABORATORS"
          title="Collaborator Notes"
          meta="VERIFIED QUOTES"
        />

        <div className="grid grid-cols-1 border-t border-b border-[#D4D2CA] md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-[#D4D2CA]">
          {portfolioData.testimonials.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.06}>
              <figure className="flex h-full flex-col justify-between p-6 sm:p-10">
                <blockquote className="text-lg sm:text-xl font-medium leading-[1.5] tracking-[-0.015em] text-[#111111]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-end justify-between border-t border-[#D4D2CA] pt-4">
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      {item.author}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.06em] text-[#575652] uppercase">
                      {item.role} · {item.organization}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#1B3B8C] tabular-nums">
                    {item.index}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
