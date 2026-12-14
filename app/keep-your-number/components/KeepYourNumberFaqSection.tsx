"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

const FAQS = [
  {
    q: "Can I keep my number when I switch to Zoiko?",
    a: "Often, yes — but it’s always subject to verification. It depends on your number, your current provider and your account. Check your transfer path and our team will confirm what’s possible.",
  },
  {
    q: "Should I cancel my old provider first?",
    a: "No. Cancelling before a transfer is confirmed can lose your number for good. Keep your existing service active until the transfer completes.",
  },
  {
    q: "How long does a transfer take?",
    a: "There’s no fixed timescale. A date is only set once the transfer has been validated with your current provider and agreed with you — we don’t guess a date.",
  },
  {
    q: "Can I move several numbers or a DDI range?",
    a: "Usually, but several numbers and ranges (DDI blocks) are handled differently from a single number and often need specialist review. Tell us what you have and our team will plan it.",
  },
  {
    q: "Is there a charge to keep my number?",
    a: "We don’t add a charge just to transfer a number in. Any costs for your chosen service, or under your old provider’s contract, are confirmed separately.",
  },
  {
    q: "What if I’m moving address?",
    a: "Keeping a number when you move home isn’t guaranteed — it can depend on where the number is from and where you’re moving to. Check your transfer path and we’ll confirm what applies.",
  },
  {
    q: "Will my 999 calls still work?",
    a: "On a digital line, emergency calls need power and working broadband, so they may not be possible during an outage. Keep a charged mobile as a backup and make sure your registered address is correct.",
  },
] as const;

export default function KeepYourNumberFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="keep-number-faq-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="keep-number-faq-heading"
          eyebrow="Help & answers"
          title="Keeping your number, answered"
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-9 lg:grid-cols-[446px_1fr]">
          <div className="space-y-4">
            <div
              className="rounded-[22px] p-[30px] text-white"
              style={{
                background: "linear-gradient(135deg, #0B355F 0%, #12507F 100%)",
              }}
            >
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[21px] font-bold leading-[24.15px] text-white">
                Not sure where to start?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Tell us about your number and situation and our team will plan a safe transfer.
                Checking a path is non-binding &mdash; nothing is transferred from this page.
              </p>
              <Link
                href="#check-my-path"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Check my transfer path</span>
                <Image
                  src="/Images/keep-your-number/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative h-[347px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/keep-your-number/faq-keep-your-number.webp"
                alt="Digital shield with a keyhole representing a secure number transfer"
                fill
                sizes="(min-width: 1024px) 446px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `keep-number-faq-panel-${index}`;
              return (
                <li
                  key={faq.q}
                  className={`overflow-hidden rounded-[12px] bg-white transition-colors ${
                    isOpen
                      ? "border border-[#F0B429] border-l-4 border-l-[#F0B429]"
                      : "border border-[#CBD9E8]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-[22px] py-[18px] text-left"
                  >
                    <span className="[font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold leading-[24px] text-[#0E2F52]">
                      {faq.q}
                    </span>

                    <span
                      className={`grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[15px] ${
                        isOpen ? "bg-[#0A3A66]" : "bg-[#EAF2FB]"
                      }`}
                    >
                      {isOpen ? (
                        <Image
                          src="/Images/keep-your-number/icons/faq-close-white.svg"
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src="/Images/keep-your-number/icons/faq-plus-navy.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div id={panelId} className="px-[22px] pb-[18px]">
                      <p className="text-[14.5px] leading-[23.2px] text-[#475467]">{faq.a}</p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
