"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "Do I need to return my router or the ONT?",
    a: "Never return or remove the ONT (the fibre box) — it’s network equipment that stays at the property. A router we provided may need returning when you leave; your contract says whether, and we confirm it. We won’t ask you to return network equipment.",
  },
  {
    q: "Will I be charged for equipment?",
    a: "Only if your contract provides for it — for example a non-return charge within a return window. We don’t state figures here, and we won’t charge you for equipment without your contract saying so.",
  },
  {
    q: "How do I get a return label and address?",
    a: "Any return is authorised and arranged with you — we provide the label, address and packing details directly when verified. We don’t publish them on this page, and a request here isn’t a booked courier.",
  },
  {
    q: "I posted it back — is that the end of it?",
    a: "Handing a parcel to a carrier isn’t the same as us receiving and confirming it. Keep any proof of postage, and we’ll confirm when the return is complete.",
  },
  {
    q: "My equipment is faulty — can I get a replacement?",
    a: "Ask us and we’ll confirm what applies to your account. We don’t promise a free replacement here — it depends on the equipment, the issue and your terms.",
  },
  {
    q: "I use a care alarm — can I move or return equipment?",
    a: "Don’t remove or return anything a care alarm or telecare depends on, or the ONT. Ask us first — we’ll make sure a line someone relies on isn’t cut off. For emergencies, call 999 from a mobile.",
  },
] as const;

export default function EquipmentReturnsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="equipment-returns-faq-heading"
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
            id="equipment-returns-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Equipment &amp; returns, answered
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
                Not sure what to do?
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Tell us what you have and we&rsquo;ll confirm whether to keep, return or recycle it
                &mdash; and we&rsquo;ll never have you return something you shouldn&rsquo;t.
              </p>
              <Link
                href="#ask-about-a-return"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Ask about a return</span>
                <Image
                  src="/Images/equipment-returns/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative h-[278px] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/equipment-returns/faq-equipment-returns.webp"
                alt="Customer checking broadband router equipment before making a return enquiry"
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
                          src="/Images/equipment-returns/icons/faq-close-white.svg"
                          alt=""
                          width={22}
                          height={22}
                          aria-hidden="true"
                        />
                      ) : (
                        <Image
                          src="/Images/equipment-returns/icons/faq-plus-navy.svg"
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
