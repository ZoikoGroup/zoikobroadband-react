import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, Shield, UserRound, Wifi } from "lucide-react";

const LAYERS = [
  {
    icon: Wifi,
    title: "Secure connectivity",
    subtitle: "Your business broadband base",
    tile: "bg-[#22A04B] text-white",
  },
  {
    icon: Shield,
    title: "Protection options",
    subtitle: "Where verified for your plan",
    tile: "bg-[#F5B82E] text-[#0E2F52]",
  },
  {
    icon: UserRound,
    title: "A specialist plan",
    subtitle: "Designed around your risks",
    tile: "bg-[#F5B82E] text-[#0E2F52]",
  },
];

export default function SecurityBundleHero() {
  return (
    <section
      aria-labelledby="security-bundle-heading"
      className="relative overflow-hidden bg-[#0B2545] text-white"
    >
      {/* Photo already has a navy tint baked in, so only a light overlay is needed */}
      <Image
        src="/Images/business-security-bundle/hero-cyber-security-laptop.webp"
        alt="Hands typing on a laptop beneath a glowing padlock shield and security icons"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[#0B2545]/45 lg:bg-[linear-gradient(90deg,rgba(11,37,69,0.55)_0%,rgba(11,37,69,0.25)_45%,rgba(11,37,69,0)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-24 z-0 hidden h-[420px] w-[420px] rounded-full border border-white/15 md:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1152px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_522px] lg:gap-12 lg:py-[54px] xl:px-0">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F5B82E] sm:text-[13px]">
            <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
            Business Bundles
          </p>
          <h1
            id="security-bundle-heading"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]"
          >
            Business Security
            <br />
            Bundle
          </h1>
          <p className="mt-5 max-w-[570px] text-base leading-relaxed text-slate-200 sm:text-lg">
            Secure connectivity brought together with protection options for your business.
            We&rsquo;re clear about what&rsquo;s general risk guidance and what&rsquo;s a sold,
            verified service &mdash; and we plan a bundle with you rather than make promises here.
          </p>

          <div className="mt-6 flex max-w-[460px] items-start gap-3 rounded-2xl border border-white/20 bg-white/5 px-4 py-4 text-sm leading-relaxed text-slate-200 backdrop-blur-sm">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" />
            <p>
              Security is layered and shared &mdash; no single product makes you safe. We
              don&rsquo;t claim guaranteed blocking, 24/7 monitoring or response times unless
              they&rsquo;re a confirmed part of your service.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <Link
              href="#plan-a-bundle"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-sm font-bold text-[#0E2F52] shadow-md transition-colors hover:bg-[#F5C242] sm:text-[15px]"
            >
              Plan your security bundle
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link
              href="#protection-options"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:text-[15px]"
            >
              Explore protection options
            </Link>
          </div>

          <p className="mt-4 flex max-w-[570px] items-start gap-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B82E]" />
            <span>
              Planning only &mdash; prices (ex VAT) and service scope are confirmed per site.
              Nothing here is a live offer or entitlement.
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-md">
          <h2 className="text-lg font-bold">What it brings together</h2>
          <p className="mt-0.5 text-sm text-slate-300">A base, protections, and a plan.</p>
          <ul className="mt-5 space-y-3">
            {LAYERS.map(({ icon: Icon, title, subtitle, tile }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0B2545]/50 px-4 py-4"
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
          <p className="mt-4 flex items-start gap-2 text-xs text-slate-300">
            <Info aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
            We design a bundle with you &mdash; we don&rsquo;t sell a one-size &ldquo;secure&rdquo; box.
          </p>
        </div>
      </div>
    </section>
  );
}
