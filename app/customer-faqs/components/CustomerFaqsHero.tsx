import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface HowToStep {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_TO_STEPS: readonly HowToStep[] = [
  { id: "search", title: "Search or browse", subtitle: "By question or topic" },
  { id: "read", title: "Read the answer", subtitle: "Plain English" },
  { id: "go", title: "Go to the right place", subtitle: "Sign in or contact us" },
] as const;

export default function CustomerFaqsHero() {
  return (
    <section
      aria-label="Customer FAQs"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/customer-faqs/customer-faqs-hero-bg.webp"
        alt="Customer support advisers wearing headsets at their desks"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.85) 0%, rgba(11, 37, 69, 0.55) 50%, rgba(11, 37, 69, 0.25) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                GUIDES &amp; ADVICE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Customer FAQs
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Clear, honest answers to common questions &mdash; getting started,
              billing, your account, Wi-Fi and technical, moving and switching,
              and phone &amp; safety. This is general help: for anything about
              your own account, sign in or contact us, and for an emergency,
              call 999.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#browse-faqs"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Browse the FAQs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#still-need-help"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Still need help?</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                General guidance only &mdash; we don&apos;t show your account
                details here, and nothing on this page confirms an order, a
                booking or compensation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  How to use this page
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Understand, then check.
                </p>
              </div>

              <ol className="space-y-1">
                {HOW_TO_STEPS.map((step, index) => (
                  <li key={step.id}>
                    <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-4 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0 text-sm font-extrabold">
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                    {index < HOW_TO_STEPS.length - 1 && (
                      <div className="flex justify-center py-1" aria-hidden="true">
                        <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  For account-specific help we verify it&apos;s you first
                  &mdash; these answers are general and don&apos;t show your
                  data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
