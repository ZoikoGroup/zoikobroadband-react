import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

export default function KeepMyNumberHero() {
  return (
    <section
      aria-label="Keep My Number"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg15.png"
        alt="Voice waveform and microphone icon displayed across a dark blue mobile screen"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.78) 50%, rgba(11, 37, 69, 0.56) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none select-none hidden lg:block absolute -bottom-36 -right-24 w-[460px] h-[460px] rounded-full border border-white/10 z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center space-x-3">
            <span className="h-[2px] w-7 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
              HELP &amp; SUPPORT &bull; CHANGES &amp; MOVING
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
            Keep My Number
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            Moving to Zoiko, changing address or upgrading your line? You can
            often keep your existing number &mdash; but it depends on your
            number, provider and account, and it&apos;s never guaranteed.
            Here&apos;s how to plan it safely.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="#check-transfer-path"
              className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
            >
              <span>Check my transfer path</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#speak-to-team"
              className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              <span>Speak to our team</span>
            </Link>
          </div>

          <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
            <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
            <p>
              Checking a transfer path is a non-binding inquiry. No number is
              transferred and no order is placed from this page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
