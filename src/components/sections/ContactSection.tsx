"use client";

import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CvButton } from "@/components/ui/CvButton";
import { Reveal } from "@/components/ui/Reveal";

type SubmitStatus = "idle" | "submitting" | "sent" | "mailto" | "error";

export function ContactSection() {
  const { personal, contact } = portfolioData;
  const hasTestimonials =
    portfolioData.showTestimonials && portfolioData.testimonials.length > 0;
  const sectionIndex = hasTestimonials ? "06" : "05";

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [projectType, setProjectType] = useState<string>(contact.projectTypes[0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard permissions
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const selectedType = String(formData.get("projectType") || projectType);
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    setStatus("submitting");
    setStatusMessage("");

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            projectType: selectedType,
            message,
            subject: `[Portfolio Inquiry — ${selectedType}] from ${name}`,
          }),
        });

        if (response.ok) {
          setStatus("sent");
          setStatusMessage("Message sent. I will get back to you soon.");
          form.reset();
          setProjectType(contact.projectTypes[0]);
          return;
        }
        throw new Error("Non-OK response");
      } catch {
        setStatus("error");
        setStatusMessage(
          `Direct submission could not complete. Please email ${personal.email} directly or try again.`
        );
        return;
      }
    }

    // Graceful mailto fallback when NEXT_PUBLIC_FORM_ENDPOINT is not configured
    const subject = encodeURIComponent(
      `Portfolio Inquiry — ${selectedType} (${name})`
    );
    const body = encodeURIComponent(
      `Hi Fatimah,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${selectedType}\n\n${message}\n`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
    setStatusMessage(
      `Opening your email client with a draft to ${personal.email}.`
    );
  };

  const activeSocials = personal.socials.filter(
    (social) => social.url && social.url.trim().length > 0
  );

  return (
    <section
      id="contact"
      className="bg-[#F6F5F0] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index={sectionIndex}
          eyebrow="CONTACT"
          title="Let's Work Together"
          meta={personal.availabilityShort}
        />

        <Reveal>
          <p className="mb-12 md:mb-16 max-w-[18ch] text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-[#111111] uppercase">
            {contact.headline}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:divide-x divide-[#D4D2CA] border-t border-[#111111] pt-10">
          {/* Left Column: Direct Email, Copy Action, Links */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:pr-12">
            <div>
              <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#575652]">
                DIRECT INQUIRY
              </p>

              <a
                href={`mailto:${personal.email}`}
                className="mt-2 block break-all text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111111] underline decoration-[#D4D2CA] underline-offset-4 transition-colors hover:text-[#1B3B8C] hover:decoration-[#1B3B8C]"
              >
                {personal.email}
              </a>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex min-h-[42px] items-center gap-2 border px-4 font-mono text-[11px] font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer rounded-[1px] ${
                    copied
                      ? "border-[#1B3B8C] bg-[#1B3B8C] text-[#F6F5F0]"
                      : "border-[#111111] bg-[#F6F5F0] text-[#111111] hover:bg-[#111111] hover:text-[#F6F5F0]"
                  }`}
                >
                  {copied ? (
                    <>
                      <span>COPIED</span>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Copy Email</span>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </>
                  )}
                </button>
                <span aria-live="polite" className="visually-hidden">
                  {copied ? "Email address copied to clipboard." : ""}
                </span>
              </div>

              <p className="mt-6 max-w-[46ch] text-sm sm:text-[15px] leading-[1.65] text-[#575652]">
                {contact.subcopy}
              </p>
            </div>

            {/* External Links List */}
            <div className="mt-10 flex flex-col border-t border-[#D4D2CA]">
              {activeSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center justify-between gap-4 border-b border-[#D4D2CA] py-3 transition-colors hover:border-[#111111]"
                >
                  <span className="text-base font-medium text-[#111111] group-hover:text-[#1B3B8C] transition-colors">
                    {social.label}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#575652]">
                    <span className="hidden sm:inline">{social.handle}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#111111] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1B3B8C]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}

              <CvButton
                cvPath={personal.cvPath}
                label="Download CV"
                variant="link"
                className="w-full"
              />
            </div>
          </div>

          {/* Right Column: Minimalist Swiss Contact Form */}
          <div className="lg:col-span-6 lg:pl-12">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              className="space-y-6"
            >
              <h3
                id="contact-form-heading"
                className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#111111]"
              >
                SEND A BRIEF
              </h3>

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]"
                >
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name or organization"
                  className="swiss-input min-h-[48px] w-full border border-[#D4D2CA] bg-[#F6F5F0] px-3.5 text-base text-[#111111] placeholder:text-[#575652]/70 transition-colors focus:border-[#111111] rounded-[1px]"
                />
                <span className="swiss-field-error font-mono text-[11px]">
                  Please enter your name.
                </span>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className="text-xs text-[#575652]">
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-describedby="contact-email-hint"
                  placeholder="you@example.com"
                  className="swiss-input min-h-[48px] w-full border border-[#D4D2CA] bg-[#F6F5F0] px-3.5 text-base text-[#111111] placeholder:text-[#575652]/70 transition-colors focus:border-[#111111] rounded-[1px]"
                />
                <span className="swiss-field-error font-mono text-[11px]">
                  Enter a valid email address (e.g. you@example.com).
                </span>
              </div>

              {/* Project Type Radio Group (4 visible options per Modern Web Guidance) */}
              <fieldset className="flex flex-col gap-2">
                <legend className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]">
                  Project Type
                </legend>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {contact.projectTypes.map((type) => {
                    const checked = projectType === type;
                    return (
                      <label
                        key={type}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-center border px-3 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors rounded-[1px] ${
                          checked
                            ? "border-[#1B3B8C] bg-[#1B3B8C] text-[#F6F5F0] font-medium"
                            : "border-[#D4D2CA] bg-[#F6F5F0] text-[#111111] hover:border-[#111111]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type}
                          checked={checked}
                          onChange={() => setProjectType(type)}
                          className="visually-hidden"
                        />
                        <span>{type}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  placeholder="Tell me about the idea, timeline, or project goals..."
                  className="swiss-input w-full border border-[#D4D2CA] bg-[#F6F5F0] p-3.5 text-base text-[#111111] placeholder:text-[#575652]/70 transition-colors focus:border-[#111111] rounded-[1px] resize-y"
                />
                <span className="swiss-field-error font-mono text-[11px]">
                  Please include a short note (at least 10 characters).
                </span>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-[#1B3B8C] bg-[#1B3B8C] px-6 font-mono text-xs font-medium tracking-[0.1em] text-[#F6F5F0] uppercase transition-colors duration-200 hover:bg-[#F6F5F0] hover:text-[#1B3B8C] cursor-pointer rounded-[1px] disabled:opacity-60"
              >
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
                <Send
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border px-4 py-3 font-mono text-xs leading-relaxed ${
                    status === "error"
                      ? "border-[#C84B24] bg-[#FDF3EF] text-[#C84B24]"
                      : "border-[#1B3B8C] bg-[#ECEAE3] text-[#111111]"
                  }`}
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
