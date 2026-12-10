import Image from "next/image";
import Link from "next/link";

const HOME_BUNDLE_STEPS = [
  {
    icon: "/Images/home-bundles/icons/broadband-base-icon.svg",
    title: "A broadband base",
    subtitle: "Full or part fibre, per address",
  },
  {
    icon: "/Images/home-bundles/icons/add-home-services-icon.svg",
    title: "Add what suits your home",
    subtitle: "Phone, mobile, TV…",
  },
  {
    icon: "/Images/home-bundles/icons/check-availability-icon.svg",
    title: "Check availability",
    subtitle: "Confirmed at your address",
  },
] as const;

export default function HomeBundlesHero() {
  return (
    <section
      aria-labelledby="home-bundles-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/home-bundles/hero-home-bundles.webp"
        alt="Home broadband consultation at a sunlit desk"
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
        className="pointer-events-none absolute -bottom-[8px] -right-[150px] z-0 hidden h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08] md:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 py-[60px] lg:min-h-[667px] lg:grid-cols-[1fr_522.5px] lg:gap-[52px]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Bundles
          </p>

          <h1
            id="home-bundles-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-4xl font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px]"
          >
            Home Bundles
          </h1>

          <p className="mt-4 max-w-[578px] text-base leading-[1.6] text-[#C8D7E6] sm:text-[18px]">
            Broadband brought together with a digital phone, mobile, TV or a connected-home setup.
            Explore what may be available at your address — plans, prices and options depend on your
            address. Each service is checked on its own, and prices include VAT.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#explore-bundles"
              className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Explore home bundles</span>
              <Image
                src="/Images/home-bundles/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#what-you-can-add"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
            >
              What you can add
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[578px] items-start gap-2 text-[15px] leading-[25.6px] text-[#EAF1F9] sm:text-[16px]">
            <Image
              src="/Images/home-bundles/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[5px] shrink-0"
            />
            <span>
              Nothing here is an order, and we don&rsquo;t show availability or a price until you
              check your address. Options depend on your home.
            </span>
          </p>
        </div>

        <div className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md">
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            How home bundles work
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Combined, but confirmed separately.
          </p>

          <ul className="mt-[18px] space-y-[10px]">
            {HOME_BUNDLE_STEPS.map((step) => (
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
              src="/Images/home-bundles/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              We don&rsquo;t show a price or a saving until you check — and nothing is confirmed
              from a postcode alone.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
