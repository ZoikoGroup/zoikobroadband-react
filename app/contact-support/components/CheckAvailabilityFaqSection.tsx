"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "Why do you need my exact address?",
    a: "Broadband availability is decided at property level — neighbouring premises in the same postcode can differ. We resolve your exact address so the result is accurate, rather than guess from a postcode.",
  },
  {
    q: "It says not available — does that mean no broadband at all?",
    a: "No. “Not available from Zoiko” only means we can’t offer broadband there right now — other providers or technologies may still serve your address. We won’t tell you there’s no broadband.",
  },
  {
    q: "What do FTTP and SOGEA mean?",
    a: "FTTP (Full Fibre) runs fibre all the way to your property; SOGEA (Part Fibre) uses fibre to the cabinet and copper for the final stretch. Which you can get depends on your address, and speeds are estimates until confirmed.",
  },
  {
    q: "Is the speed shown guaranteed?",
    a: "No — any speed shown is an estimate, not a guaranteed top speed. Your confirmed speed is set out before you order and can depend on your line and setup.",
  },
  {
    q: "Does this check look up my account?",
    a: "No. It only checks what can be delivered to a premises. It doesn’t show any account, current resident or previous contract — your privacy is protected.",
  },
  {
    q: "Does a result mean I’ve ordered?",
    a: "No. It’s a service check only — nothing is ordered, activated or billed. You choose a plan and confirm everything separately.",
  },
] as const;

export default function CheckAvailabilityFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="check-availability-faq-heading"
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
            id="check-availability-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Checking availability, answered
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-9 lg:grid-cols-[446px_1fr]">
          <div className="space-y-4">
            <div
              className="rounded-[22px] p-[30px] text-white"
              style={{
                background: "linear-gradient(135deg, #0B355F 0%, #12507F 100%)",
              }}
            >
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[21px] font-bold leading-[24.15px] text-white">
                Available at your home?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                A positive result is a start &mdash; you&rsquo;ll still confirm the plan, speed and
                price. Nothing is ordered from this check.
              </p>
              <Link
                href="#check-availability"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Check my address</span>
                <Image
                  src="/Images/contact-support/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative h-[285px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/contact-support/faq-check-availability.webp"
                alt="Customer checking UK postcode broadband availability from home"
                fill
                sizes="(min-width: 1024px) 446px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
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
                          src="/Images/contact-support/icons/faq-close-white.svg"
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src="/Images/contact-support/icons/faq-plus-navy.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="px-[22px] pb-[18px]">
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
