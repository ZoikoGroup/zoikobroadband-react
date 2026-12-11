import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "./ui";

export default function AvailabilityCtaSection() {
  return (
    <section aria-labelledby="availability-cta-heading" className="bg-white px-4 py-16 sm:px-6 sm:py-[72px]">
      <div className="relative mx-auto max-w-[1152px] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#0B2F5B_0%,#124A80_100%)] px-6 py-14 text-center text-white sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-16 hidden h-[360px] w-[360px] rounded-full border border-white/10 md:block"
        />
        <div className="relative mx-auto max-w-[560px]">
          <Eyebrow light>Service check</Eyebrow>
          <h2
            id="availability-cta-heading"
            className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-[40px]"
          >
            Check broadband at your
            <br className="hidden sm:block" /> address
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
            Enter your postcode and choose your exact premises for an honest result. A positive result
            still needs a plan, speed and price to be confirmed &mdash; and if we can&rsquo;t serve
            your address, we&rsquo;ll say so without pretending there&rsquo;s no broadband.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#check-availability"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
            >
              Check my address
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#address-help"
              className="inline-flex items-center rounded-lg border border-white/50 px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
            >
              Get help
            </Link>
          </div>
          <p className="mx-auto mt-5 max-w-[400px] text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            Service check only &mdash; not an order, not a postcode-only promise, and no account is
            looked up.
          </p>
        </div>
      </div>
    </section>
  );
}
