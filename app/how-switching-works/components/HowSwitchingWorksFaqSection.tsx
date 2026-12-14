"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

const FAQS = [
  {
    q: "What is One Touch Switch?",
    a: "It’s the UK process for eligible broadband switches where your new provider leads the switch. You contact them, get clear information, give informed consent, and the providers coordinate — so you don’t cancel your old service yourself.",
  },
  {
    q: "Do I cancel my old provider myself?",
    a: "Usually not. With One Touch Switch, your new provider arranges the switch and your old service ends as part of it. Cancelling yourself first could leave you without a connection.",
  },
  {
    q: "Is an early date the date it’ll actually happen?",
    a: "Not necessarily. An early, indicative date is a guide. Your switch date is agreed with you, and activation is confirmed to you — we won’t present a guess as a promise.",
  },
  {
    q: "Will I keep my phone number?",
    a: "A number can often transfer as part of the switch, but it isn’t automatic and eligibility is checked. See Keep My Number for how it works.",
  },
  {
    q: "Could I be charged to switch?",
    a: "If you’re still in a minimum term, your old provider may apply early-exit charges. You’ll be told about any charges before you commit, so you can decide.",
  },
  {
    q: "Does this page start a switch?",
    a: "No. This page is general information only — it doesn’t place an order, contact any provider, port a number or book an engineer. You start a switch with your chosen new provider.",
  },
] as const;

export default function HowSwitchingWorksFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="how-switching-faq-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="how-switching-faq-heading"
          eyebrow="Help & answers"
          title="How switching works, answered"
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
                Thinking of switching?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Understand the process here, then start a switch with your chosen provider when
                you&rsquo;re ready. Don&rsquo;t cancel your old provider yourself.
              </p>
              <Link
                href="/switch-to-zoiko"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Switch to Zoiko</span>
                <Image
                  src="/Images/how-switching-works/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative h-[264px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/how-switching-works/faq-how-switching-works.webp"
                alt="Wi-Fi router glowing on a desk at home"
                fill
                sizes="(min-width: 1024px) 446px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `how-switching-faq-panel-${index}`;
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
                          src="/Images/how-switching-works/icons/faq-close-white.svg"
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src="/Images/how-switching-works/icons/faq-plus-navy.svg"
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
