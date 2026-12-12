import React from "react";
import Image from "next/image";
import Link from "next/link";

const PAGE_STEPS = [
  {
    number: "1",
    title: "Safety check",
    subtitle: "Care, telecare or power",
  },
  {
    number: "2",
    title: "Wi-Fi or service?",
    subtitle: "Narrow it down",
  },
  {
    number: "3",
    title: "Improve or report",
    subtitle: "Tips, or the right route",
  },
] as const;

export default function RoutersWifiHero() {
  return (
    <section
      aria-labelledby="routers-wifi-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/routers-wifi/hero-routers-wifi.webp"
        alt="Home router on a wooden desk connected to a laptop, smartphone, and glowing network globe"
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
        className="pointer-events-none absolute -bottom-[58px] -right-[150px] z-0 hidden h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08] md:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 py-[60px] lg:min-h-[688px] lg:grid-cols-[1fr_522.5px] lg:gap-[52px]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Wi-Fi &amp; Equipment
          </p>

          <h1
            id="routers-wifi-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-4xl font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px]"
          >
            Routers &amp; Wi-Fi
          </h1>

          <p className="mt-4 max-w-[578px] text-base leading-[1.6] text-[#C8D7E6] sm:text-[18px]">
            Understand your router and get the most from your Wi-Fi, safely. Identify your
            equipment, connect the right kit for your service, and tell a Wi-Fi issue from a
            service fault. Model-specific steps need your confirmed model — we don&rsquo;t publish
            default logins, invented specs, or guaranteed Wi-Fi speeds, and we won&rsquo;t ask you
            to reset a critical line.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#safety-first"
              className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Get started</span>
              <Image
                src="/Images/routers-wifi/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#faqs"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
            >
              Wi-Fi or service?
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[578px] items-start gap-2 text-[15px] leading-[25.6px] text-[#EAF1F9] sm:text-[16px]">
            <Image
              src="/Images/routers-wifi/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[5px] shrink-0"
            />
            <span>
              General guidance, plus your model&rsquo;s official guide. If you rely on your line
              for care or emergencies, use the assisted path — and for emergencies, call 999.
            </span>
          </p>
        </div>

        <div className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md">
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            How to use this page
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Safety, then the right fix.
          </p>

          <div className="mt-[18px] space-y-2.5">
            {PAGE_STEPS.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.08] bg-[#082543]/40 px-[15px] py-[13px]">
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F0B429] text-[16px] font-normal text-[#0E2F52]">
                    {step.number}
                  </span>
                  <span>
                    <span className="block text-[14px] font-bold leading-[22.4px] text-white">
                      {step.title}
                    </span>
                    <span className="block text-[12px] leading-[25.6px] text-[#ABC0D4]">
                      {step.subtitle}
                    </span>
                  </span>
                </div>

                {index < PAGE_STEPS.length - 1 && (
                  <div className="pl-[26px]" aria-hidden="true">
                    <Image
                      src="/Images/routers-wifi/icons/step-arrow-down.svg"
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
              src="/Images/routers-wifi/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              We give general guidance and point to your model&rsquo;s official guide — not default
              logins or reset recipes.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
