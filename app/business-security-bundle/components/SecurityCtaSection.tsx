import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SecurityCtaSection() {
  return (
    <section aria-labelledby="security-cta-heading" className="bg-white px-4 py-16 sm:px-6 sm:py-[72px]">
      <div className="relative mx-auto max-w-[1152px] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#0B2F5B_0%,#124A80_100%)] px-6 py-14 text-center text-white sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-16 hidden h-[360px] w-[360px] rounded-full border border-white/10 md:block"
        />
        <div className="relative mx-auto max-w-[560px]">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F5B82E]">
            <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
            Plan sensibly
          </p>
          <h2
            id="security-cta-heading"
            className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-[40px]"
          >
            Plan a security bundle
            <br className="hidden sm:block" /> that fits your business
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Talk to a specialist about secure connectivity and the protections that suit your risks and
            site &mdash; priced ex VAT and confirmed per site. We&rsquo;ll be honest about what each
            service does, and we won&rsquo;t promise an outcome no product can.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#plan-a-bundle"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
            >
              Plan your security bundle
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#protection-options"
              className="inline-flex items-center rounded-lg border border-white/50 px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Explore protection options
            </Link>
          </div>
          <p className="mx-auto mt-5 max-w-[420px] text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            Planning only &mdash; not an order, not a guarantee, and no price or offer is represented as
            live.
          </p>
        </div>
      </div>
    </section>
  );
}
