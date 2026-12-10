"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "Is every bundle available at my home?",
    a: "Not necessarily. Availability depends on your address and the services involved, and each is checked separately. We don’t show a price or “Available” until you check your exact home.",
  },
  {
    q: "Is there one bill for everything?",
    a: "We don’t promise a single bill here. How billing works is set out before you order — we won’t imply something we haven’t confirmed.",
  },
  {
    q: "Do bundles save money?",
    a: "Only where a genuine saving applies, on the stated terms. Use Compare Home Bundles or See Your Savings for an honest, illustrative comparison — never a “saving” we can’t stand behind.",
  },
  {
    q: "Do I have to take everything?",
    a: "You don’t have to take everything — mix broadband with a phone, mobile, TV or connected-home setup. Each is checked and priced separately for your home.",
  },
  {
    q: "Do prices include VAT?",
    a: "Home prices are shown including VAT, and confirmed for your address. The full costs are set out before you order.",
  },
  {
    q: "What about care alarms or critical lines?",
    a: "Flag any site with a care alarm, lift, telecare or critical line. We arrange a specialist safety review and won’t migrate a line something essential depends on until it’s safe.",
  },
] as const;

export default function HomeBundlesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="home-bundles-faq-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Help &amp; answers
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="home-bundles-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Home bundles, answered
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-9 lg:grid-cols-[446px_1fr]">
          <div className="space-y-5">
            <div
              className="rounded-[22px] p-[30px] text-white"
              style={{
                background: "linear-gradient(135deg, #0B355F 0%, #12507F 100%)",
              }}
            >
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[21px] font-bold leading-[24.15px] text-white">
                Not sure which to pick?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Compare a few, or ask a specialist for a tailored quote confirmed for your site.
                Nothing is ordered until you accept.
              </p>
              <Link
                href="#explore-bundles"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Explore bundles</span>
                <Image
                  src="/Images/home-bundles/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative aspect-[1080/573] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/home-bundles/faq-home-bundles.webp"
                alt="Advisers shaking hands over a laptop after reviewing home bundle options"
                fill
                sizes="(min-width: 1024px) 446px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <li
                  key={item.q}
                  className={`rounded-[12px] border bg-white transition-colors ${
                    isOpen ? "border-[#F0B429] border-l-4" : "border-[#CBD9E8]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`hb-faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`hb-faq-panel-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-[18px] text-left"
                    >
                      <span className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[25.6px] text-[#0E2F52]">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full ${
                          isOpen ? "bg-[#0A3A66]" : "bg-[#EAF2FB]"
                        }`}
                      >
                        <Image
                          src={
                            isOpen
                              ? "/Images/home-bundles/icons/faq-close-white.svg"
                              : "/Images/home-bundles/icons/faq-plus-navy.svg"
                          }
                          alt=""
                          width={isOpen ? 22 : 16}
                          height={isOpen ? 22 : 16}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`hb-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`hb-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className="px-5 pb-5 text-[14.5px] leading-[23.2px] text-[#475467]"
                  >
                    {item.a}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
