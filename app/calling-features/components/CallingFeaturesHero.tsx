import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleDot,
  Info,
  ListFilter,
  PhoneCall,
} from "lucide-react";

interface CallingFeatureGuideItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_TO_READ_ITEMS: readonly CallingFeatureGuideItem[] = [
  {
    id: "browse-by-goal",
    icon: ListFilter,
    title: "Browse by goal or category",
    subtitle: "Find features by what you want to do",
  },
  {
    id: "check-dependencies",
    icon: CircleDot,
    title: "Check the dependencies",
    subtitle: "Each feature lists what it needs",
  },
  {
    id: "ask-us-to-confirm",
    icon: PhoneCall,
    title: "Ask us to confirm",
    subtitle: "We verify for your plan",
  },
] as const;

export default function CallingFeaturesHero() {
  return (
    <section
      aria-label="Calling features"
      className="relative w-full min-h-[640px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      {/* Full-bleed background image */}
      <Image
        src="/Images/calling/3.png"
        alt="Desktop monitor, smartphone, laptop and headset for home digital voice calling"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Deep Navy Linear Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.94) 0%, rgba(11, 37, 69, 0.85) 52%, rgba(15, 48, 92, 0.72) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Decorative Outline Circle on Bottom-Right */}
      <div
        className="pointer-events-none select-none z-0 hidden md:block absolute -bottom-28 -right-16 w-[440px] h-[440px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Consultative Disclaimer */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Tag */}
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                DIGITAL LINES &bull; HOME PHONE &amp; VOICE
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Calling features
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Explore ways to manage calls on your home digital phone &mdash;
              caller display, voicemail, call waiting, diversion and more. These
              are features that may be available; what you can use depends on
              your plan and equipment.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#explore-features"
                className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Explore features</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#ask-about-a-feature"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Ask about a feature</span>
              </Link>
            </div>

            {/* Consultative Disclaimer Footnote */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <span>
                This isn&apos;t an order page &mdash; nothing is activated here,
                and no feature is confirmed as sold until it&apos;s checked for
                your account.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic 3-Item Guide Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF0F] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  How to read this page
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  Ways to manage your calls &mdash; availability depends on your
                  plan.
                </p>
              </div>

              {/* 3-Step Guide List */}
              <div className="space-y-3">
                {HOW_TO_READ_ITEMS.map((item) => {
                  const IconComponent = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="bg-[#08254366] border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white leading-snug">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Card Bottom Availability Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  Availability depends on your service, plan and compatible
                  equipment.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
