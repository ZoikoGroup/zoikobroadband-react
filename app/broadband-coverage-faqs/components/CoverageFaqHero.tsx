import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

const STEPS = [
  { title: "Read the basics", subtitle: "Coverage, tech and speed" },
  { title: "Search your question", subtitle: "Filter by topic" },
  { title: "Check your address", subtitle: "For a real result" },
];

export default function CoverageFaqHero() {
  return (
    <section
      aria-labelledby="coverage-faqs-heading"
      className="relative overflow-hidden bg-[#0B2545] text-white"
    >
      {/* Photo already has a navy gradient baked in on the left, so only a light overlay is needed */}
      <Image
        src="/Images/broadband-coverage-faqs/hero-globe-wifi-coverage.webp"
        alt="A glowing globe with a Wi-Fi signal above it on a dark blue background"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="z-0 object-cover object-right"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[#0B2545]/55 lg:bg-[linear-gradient(90deg,rgba(11,37,69,0.45)_0%,rgba(11,37,69,0.15)_50%,rgba(11,37,69,0)_100%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1152px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_492px] lg:gap-12 lg:py-[84px] xl:px-0">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F5B82E] sm:text-[13px]">
            <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
            Check Availability
          </p>
          <h1
            id="coverage-faqs-heading"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]"
          >
            Broadband Coverage
            <br />
            FAQs
          </h1>
          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-slate-200 sm:text-lg">
            Clear, accurate answers about UK broadband coverage &mdash; full fibre, part fibre, speeds,
            and checking your address. This is an explainer, not a live checker, a quote or a speed
            guarantee. For a real result, check your exact address.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="#browse-faqs"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-sm font-bold text-[#0E2F52] shadow-md transition-colors hover:bg-[#F5C242] sm:text-[15px]"
            >
              Browse the FAQs
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#check-your-address"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:text-[15px]"
            >
              Check my address
            </Link>
          </div>

          <p className="mt-5 flex max-w-[540px] items-start gap-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" />
            <span>
              General guidance only &mdash; a postcode doesn&rsquo;t mean the same service for every
              property, and nothing here confirms availability or an order.
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-md">
          <h2 className="text-lg font-bold">How to use this page</h2>
          <p className="mt-0.5 text-sm text-slate-300">Understand, then check.</p>
          <ol className="mt-5 space-y-3">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B2545]/55 px-4 py-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E] text-sm font-bold text-[#0E2F52]">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-bold">{step.title}</span>
                  <span className="mt-0.5 block text-xs text-slate-300">{step.subtitle}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
            <Info aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
            These answers explain how coverage works &mdash; only a property-level check confirms
            what you can get.
          </p>
        </div>
      </div>
    </section>
  );
}
