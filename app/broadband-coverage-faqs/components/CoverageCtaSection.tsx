import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "./ui";

export default function CoverageCtaSection() {
  return (
    <section aria-labelledby="coverage-cta-heading" className="bg-white px-4 pb-16 sm:px-6 sm:pb-[72px]">
      <div className="relative mx-auto max-w-[1152px] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#0B2F5B_0%,#124A80_100%)] px-6 py-14 text-center text-white sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-16 hidden h-[360px] w-[360px] rounded-full border border-white/10 md:block"
        />
        <div className="relative mx-auto max-w-[560px]">
          <Eyebrow light>Get a real answer</Eyebrow>
          <h2
            id="coverage-cta-heading"
            className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-[40px]"
          >
            Understand coverage,
            <br className="hidden sm:block" /> then check your address
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            These FAQs explain how broadband coverage works. For what can actually be offered at your
            property &mdash; and an honest result if it can&rsquo;t &mdash; check your exact address.
            Nothing here confirms availability or an order.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/check-availability"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
            >
              Check Broadband Availability
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#browse-faqs"
              className="inline-flex items-center rounded-lg border border-white/50 px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Back to FAQs
            </Link>
          </div>
          <p className="mx-auto mt-5 max-w-[360px] text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            General guidance only &mdash; not a live check, a quote, or a speed guarantee.
          </p>
        </div>
      </div>
    </section>
  );
}
