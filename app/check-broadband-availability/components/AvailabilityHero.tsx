import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Info, X } from "lucide-react";

const OUTCOMES = [
  {
    icon: Check,
    title: "Available",
    subtitle: "We can offer broadband here",
    tile: "bg-[#22A04B] text-white",
  },
  {
    icon: Clock,
    title: "Subject to checks / planned",
    subtitle: "Not confirmed yet",
    tile: "bg-[#F5B82E] text-[#0E2F52]",
  },
  {
    icon: X,
    title: "Not from us / unknown",
    subtitle: "We won’t deny other options",
    tile: "bg-[#F5B82E] text-[#0E2F52]",
  },
];

export default function AvailabilityHero() {
  return (
    <section
      aria-labelledby="check-availability-heading"
      className="relative overflow-hidden bg-[#0B2545] text-white"
    >
      {/* Photo already has a navy gradient baked in on the left, so only a light overlay is needed */}
      <Image
        src="/Images/check-broadband-availability/hero-router-network-security.webp"
        alt="A Wi-Fi router with glowing network and padlock icons above it"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="z-0 object-cover object-right"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[#0B2545]/60 lg:bg-[linear-gradient(90deg,rgba(11,37,69,0.5)_0%,rgba(11,37,69,0.2)_50%,rgba(11,37,69,0.1)_100%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1152px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_492px] lg:gap-12 lg:py-[84px] xl:px-0">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F5B82E] sm:text-[13px]">
            <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
            Check Availability
          </p>
          <h1
            id="check-availability-heading"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]"
          >
            Check Broadband
            <br />
            Availability
          </h1>
          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-slate-200 sm:text-lg">
            See what broadband can be offered at your address. Enter your postcode and choose your
            exact premises for an honest result &mdash; we check your property, not just your
            postcode, and this is a service check, not an order.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="#check-availability"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-sm font-bold text-[#0E2F52] shadow-md transition-colors hover:bg-[#F5C242] sm:text-[15px]"
            >
              Check my address
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#what-results-mean"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:text-[15px]"
            >
              What results mean
            </Link>
          </div>

          <p className="mt-5 flex max-w-[540px] items-start gap-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" />
            <span>
              We don&rsquo;t claim coverage everywhere, and a result here isn&rsquo;t an order. Speeds
              and technologies are estimates, confirmed before you order.
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-md">
          <h2 className="text-lg font-bold">What a result can be</h2>
          <p className="mt-0.5 text-sm text-slate-300">Honest states, at property level.</p>
          <ul className="mt-5 space-y-3">
            {OUTCOMES.map(({ icon: Icon, title, subtitle, tile }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B2545]/55 px-4 py-4"
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tile}`}>
                  <Icon aria-hidden className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="mt-0.5 block text-xs text-slate-300">{subtitle}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
            <Info aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
            If we can&rsquo;t serve your address, that doesn&rsquo;t mean there&rsquo;s no broadband
            &mdash; other providers or technologies may.
          </p>
        </div>
      </div>
    </section>
  );
}
