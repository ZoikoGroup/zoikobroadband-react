import Image from "next/image";
import Link from "next/link";

const BUNDLE_STEPS = [
  {
    icon: "/Images/business-bundles/icons/connectivity-base-icon.svg",
    title: "A connectivity base",
    subtitle: "Full or part fibre, per site",
  },
  {
    icon: "/Images/business-bundles/icons/add-services-icon.svg",
    title: "Add the services you need",
    subtitle: "Voice, mobile, security…",
  },
  {
    icon: "/Images/business-bundles/icons/plan-specialist-icon.svg",
    title: "Plan with a specialist",
    subtitle: "Designed around your business",
  },
] as const;

export default function BusinessBundlesHero() {
  return (
    <section
      aria-labelledby="business-bundles-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/business-bundles/hero-business-bundles.webp"
        alt="Business team reviewing analytics and connectivity plans in a modern office"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 80% -10%, rgba(240, 180, 41, 0.1) 0%, rgba(240, 180, 41, 0) 60%), linear-gradient(239deg, rgba(43, 66, 87, 0.55) 8%, rgba(10, 36, 64, 0.97) 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[31px] -right-[150px] z-0 hidden h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08] md:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 py-[60px] lg:min-h-[644px] lg:grid-cols-[1fr_522.5px] lg:gap-[52px]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Bundles
          </p>

          <h1
            id="business-bundles-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-4xl font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px]"
          >
            Business Bundles
          </h1>

          <p className="mt-4 max-w-[578px] text-base leading-[1.6] text-[#C8D7E6] sm:text-[18px]">
            Broadband, voice, mobile, multi-site and security — brought together for your business.
            Explore what may be available for a single site or across several locations. Each
            service is checked and priced on its own, ex VAT, confirmed per site.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#explore-bundles"
              className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Explore business bundles</span>
              <Image
                src="/Images/business-bundles/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#single-or-multi-site"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
            >
              Single or multi-site?
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[578px] items-start gap-2 text-[15px] leading-[25.6px] text-[#EAF1F9] sm:text-[16px]">
            <Image
              src="/Images/business-bundles/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[5px] shrink-0"
            />
            <span>
              Not every service is available everywhere, and nothing here is an order. Availability,
              design and prices are confirmed per site.
            </span>
          </p>
        </div>

        <div className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md">
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            How business bundles work
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Combined, but confirmed separately.
          </p>

          <ul className="mt-[18px] space-y-[10px]">
            {BUNDLE_STEPS.map((step) => (
              <li
                key={step.title}
                className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.08] bg-[#082543]/40 px-[15px] py-[13px]"
              >
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F0B429]">
                  <Image
                    src={step.icon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </span>
                <span>
                  <span className="block text-[14px] font-bold leading-[22.4px] text-white">
                    {step.title}
                  </span>
                  <span className="block text-[12px] leading-[19.2px] text-[#ABC0D4]">
                    {step.subtitle}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/business-bundles/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              We don&rsquo;t promise a single bill, a saving, or that everything is available
              everywhere.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
