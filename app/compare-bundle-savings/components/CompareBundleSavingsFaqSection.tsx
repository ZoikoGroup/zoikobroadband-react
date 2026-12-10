"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "Is this my actual saving?",
    a: "No. It’s an illustrative total-cost difference between a bundle and the same services taken separately, on the same basis. It isn’t a quote, and no saving is guaranteed — your real price is confirmed per address in a quote.",
  },
  {
    q: "Why do I have to confirm my address first?",
    a: "Because a saving only means something for services you can actually get. We don’t show a figure from a postcode alone — we resolve your exact premises so the comparison is fair.",
  },
  {
    q: "Why do you sometimes not show a saving?",
    a: "If we can’t build an equivalent, separately-priced reference on the same basis — for example a specialist-designed or multi-site bundle — we won’t invent a number. We show the eligible products and explain why a reliable saving can’t be calculated.",
  },
  {
    q: "What makes the comparison “fair”?",
    a: "Both sides use the same premises, the same services, the same VAT basis, the same mandatory charges, the same promotional periods, the same contract term and the same period. Anything else wouldn’t be like for like.",
  },
  {
    q: "Do these prices include VAT?",
    a: "The sample figures here are illustrative; the VAT basis is shown, and consumer prices include VAT while business prices exclude it. Your quote states the exact basis and the full costs.",
  },
  {
    q: "Does comparing create an order?",
    a: "No. It’s a comparison only — nothing is ordered, activated or billed, and no price or saving is represented as live.",
  },
] as const;

export default function CompareBundleSavingsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="compare-bundle-savings-faq-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Help &amp; answers
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="compare-bundle-savings-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Comparing bundle savings, answered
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
                Want the real figures?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                This is an illustrative comparison. For your actual price and any genuine saving,
                confirmed per address, request a tailored quote.
              </p>
              <Link
                href="/tailored-bundle-quote"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Request a quote</span>
                <Image
                  src="/Images/compare-bundle-savings/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative aspect-[736/488] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/compare-bundle-savings/faq-compare-bundle-savings.webp"
                alt="Financial bar chart and stacked coins illustrating transparent cost comparison"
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
                      id={`cbs-faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`cbs-faq-panel-${idx}`}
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
                              ? "/Images/compare-bundle-savings/icons/faq-close-white.svg"
                              : "/Images/compare-bundle-savings/icons/faq-plus-navy.svg"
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
                    id={`cbs-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`cbs-faq-btn-${idx}`}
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
