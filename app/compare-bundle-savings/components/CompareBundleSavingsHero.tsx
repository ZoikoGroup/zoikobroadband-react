import React from "react";
import Image from "next/image";
import Link from "next/link";

const COMPARISON_STEPS = [
  {
    number: "1",
    title: "Confirm your address",
    subtitle: "No postcode-only result",
  },
  {
    number: "2",
    title: "Bundle vs separate",
    subtitle: "The same services, same basis",
  },
  {
    number: "3",
    title: "A difference, or a reason",
    subtitle: "Explained, never faked",
  },
] as const;

export default function CompareBundleSavingsHero() {
  return (
    <section
      aria-labelledby="compare-bundle-savings-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/compare-bundle-savings/hero-compare-bundle-savings.webp"
        alt="Rising financial comparison chart glowing above a digital tablet"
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
        className="pointer-events-none absolute -bottom-[83px] -right-[150px] z-0 hidden h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08] md:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 py-[60px] lg:min-h-[663px] lg:grid-cols-[1fr_522.5px] lg:gap-[52px]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Bundles
          </p>

          <h1
            id="compare-bundle-savings-heading"
            className="mt-[18px] max-w-[578px] [font-family:var(--font-jakarta),sans-serif] text-4xl font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px]"
          >
            Compare Bundle Savings
          </h1>

          <p className="mt-4 max-w-[578px] text-base leading-[1.6] text-[#C8D7E6] sm:text-[18px]">
            Compare the total cost of an eligible Zoiko bundle against taking the same services
            separately — on exactly the same basis. We only show a difference when there&rsquo;s a
            fair, like-for-like reference and your address is confirmed. Where we can&rsquo;t
            calculate one reliably, we say so plainly.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#compare-costs"
              className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Compare costs</span>
              <Image
                src="/Images/compare-bundle-savings/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#how-we-compare"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
            >
              How we compare
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[578px] items-start gap-2 text-[15px] leading-[25.6px] text-[#EAF1F9] sm:text-[16px]">
            <Image
              src="/Images/compare-bundle-savings/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[5px] shrink-0"
            />
            <span>
              We never show a &ldquo;Save £X&rdquo; without a real, equivalent reference and a
              confirmed address. Figures are illustrative and not a quote.
            </span>
          </p>
        </div>

        <div className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md">
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            How a fair comparison works
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Same basis, or no number.
          </p>

          <div className="mt-[18px] space-y-2.5">
            {COMPARISON_STEPS.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.08] bg-[#082543]/40 px-[15px] py-[13px]">
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F0B429] text-[16px] font-normal text-[#0E2F52]">
                    {step.number}
                  </span>
                  <span>
                    <span className="block text-[14px] font-bold leading-[22.4px] text-white">
                      {step.title}
                    </span>
                    <span className="block text-[12px] leading-[19.2px] text-[#ABC0D4]">
                      {step.subtitle}
                    </span>
                  </span>
                </div>

                {index < COMPARISON_STEPS.length - 1 && (
                  <div className="pl-[26px]" aria-hidden="true">
                    <Image
                      src="/Images/compare-bundle-savings/icons/step-arrow-down.svg"
                      alt=""
                      width={16}
                      height={26}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/compare-bundle-savings/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              If we can&rsquo;t compare like for like, we show the products and explain why — not a
              made-up saving.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
