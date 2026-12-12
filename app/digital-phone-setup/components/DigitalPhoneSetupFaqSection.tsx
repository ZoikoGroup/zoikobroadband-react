"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "How do I set up my digital phone?",
    a: "Check your broadband is on, identify your router/adapter model, then connect your phone to the assigned voice port using the guide for your model — not the old telephone wall socket. When it’s active, test with an ordinary (non-999) call.",
  },
  {
    q: "Do I need an ONT?",
    a: "Full fibre usually uses an ONT (a small indoor box the fibre terminates at); other setups don’t. Connect to the router or adapter as your model guide shows — don’t assume every home has an ONT.",
  },
  {
    q: "How do I know it’s activated?",
    a: "The authoritative status is in your account or order — not a tick box on this page. A dial tone is a good sign but isn’t proof everything works, especially for connected devices.",
  },
  {
    q: "How do I test my phone?",
    a: "Make an ordinary, non-emergency call to check outgoing, and have someone call you for incoming. Never call 999 or 112 to test. If a care device uses the line, have the supplier confirm it works.",
  },
  {
    q: "What if I use a care alarm or telecare?",
    a: "Don’t set up or disconnect anything until it’s checked. Tell both your provider and the device supplier and get an assisted review — a dial tone doesn’t prove a care device still works.",
  },
  {
    q: "What if my appointment is missed or kit is damaged?",
    a: "Contact support to reschedule or replace it — don’t improvise with other hardware or rewire anything, and don’t cancel your existing service on an unconfirmed result.",
  },
] as const;

export default function DigitalPhoneSetupFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="digital-phone-faq-heading"
      className="scroll-mt-36 bg-white pt-4 pb-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Help &amp; answers
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="digital-phone-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Phone &amp; router setup, answered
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
                Not sure where to start?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Read the safety panel, run the preparation checklist, then follow the guide for your
                equipment. If you rely on your line for care or emergencies, get assisted help
                first.
              </p>
              <Link
                href="#prepare"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Find my setup steps</span>
                <Image
                  src="/Images/digital-phone-setup/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative h-[239px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/digital-phone-setup/faq-digital-phone-setup.webp"
                alt="Desk setup with telephone and broadband equipment connected neatly"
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
                          src="/Images/digital-phone-setup/icons/faq-close-white.svg"
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src="/Images/digital-phone-setup/icons/faq-plus-navy.svg"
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
