import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-[#D4D2CA] bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="PROFILE"
          title="About & How My Brain Works"
          meta="BACKGROUND / WORKFLOW"
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-0 lg:divide-x divide-[#D4D2CA]">
          {/* Left Column: Pull Quote + Bio + Education & Tools Ledger */}
          <div className="lg:col-span-7 lg:pr-12">
            <Reveal>
              <blockquote className="border-l-2 border-[#1B3B8C] pl-5 sm:pl-6 text-xl sm:text-2xl lg:text-[26px] font-medium tracking-[-0.025em] leading-[1.3] text-[#111111]">
                &ldquo;{about.pullQuote}&rdquo;
              </blockquote>

              <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.7] text-[#575652] max-w-[65ch]">
                {about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Education Ledger Table */}
            <Reveal delay={0.08} className="mt-12">
              <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#111111]">
                EDUCATION LEDGER
              </div>
              <div className="overflow-x-auto border-t border-[#111111]">
                <table className="w-full border-collapse text-left">
                  <caption className="visually-hidden">
                    Academic background of Fatimah Azzahra Almuhdar
                  </caption>
                  <thead>
                    <tr className="border-b border-[#D4D2CA] font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
                      <th scope="col" className="py-3 pr-4 font-medium">
                        Year
                      </th>
                      <th scope="col" className="py-3 px-4 font-medium">
                        Institution
                      </th>
                      <th scope="col" className="py-3 pl-4 font-medium">
                        Focus
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4D2CA] text-sm">
                    {about.education.map((edu) => (
                      <tr
                        key={edu.institution}
                        className="transition-colors hover:bg-[#ECEAE3]/60"
                      >
                        <td className="py-3.5 pr-4 font-mono text-xs text-[#1B3B8C] whitespace-nowrap tabular-nums">
                          {edu.period}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#111111]">
                          {edu.institution}
                        </td>
                        <td className="py-3.5 pl-4 text-[#575652]">
                          {edu.program}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            {/* Tools & Core Competencies Ledger Table */}
            <Reveal delay={0.12} className="mt-10">
              <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#111111]">
                TOOLS &amp; CORE COMPETENCIES
              </div>
              <div className="overflow-x-auto border-t border-[#111111]">
                <table className="w-full border-collapse text-left">
                  <caption className="visually-hidden">
                    Design, content, and Digital Business tools
                  </caption>
                  <thead>
                    <tr className="border-b border-[#D4D2CA] font-mono text-[10px] tracking-[0.1em] uppercase text-[#575652]">
                      <th scope="col" className="py-3 pr-4 font-medium w-[190px]">
                        Category
                      </th>
                      <th scope="col" className="py-3 pl-4 font-medium">
                        Tools &amp; Methods
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4D2CA] text-sm">
                    {about.tools.map((group) => (
                      <tr
                        key={group.category}
                        className="transition-colors hover:bg-[#ECEAE3]/60"
                      >
                        <th
                          scope="row"
                          className="py-3.5 pr-4 align-top font-mono text-xs font-medium text-[#111111]"
                        >
                          {group.category}
                        </th>
                        <td className="py-3.5 pl-4 text-[#575652]">
                          {group.items.join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>

          {/* Right Column: How My Brain Works (4-Row Process Breakdown) */}
          <div className="lg:col-span-5 lg:pl-12">
            <Reveal delay={0.08}>
              <div className="mb-4 flex items-center justify-between border-b border-[#111111] pb-3">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]">
                  HOW MY BRAIN WORKS
                </h3>
                <span className="font-mono text-[10px] tracking-[0.08em] text-[#575652] uppercase">
                  04 STAGES
                </span>
              </div>

              <ol className="divide-y divide-[#D4D2CA] border-b border-[#D4D2CA]">
                {about.processSteps.map((step) => (
                  <li
                    key={step.index}
                    className="group py-6 transition-colors duration-200 hover:bg-[#ECEAE3]/65 sm:px-3 sm:-mx-3"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#C84B24] tabular-nums">
                        {step.index} /
                      </span>
                      <h4 className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.06em] text-[#111111] uppercase">
                        {step.title}
                      </h4>
                    </div>
                    <p className="mt-2.5 pl-8 text-sm sm:text-[15px] leading-[1.65] text-[#575652]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
