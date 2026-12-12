"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQS = [
  {
    q: "My Wi-Fi is weak in some rooms — is that a fault?",
    a: "Usually not — it’s often a coverage issue. Try the placement and interference tips, and consider mesh or extenders for larger homes. If a wired device also has no internet, that points to the service instead.",
  },
  {
    q: "Should I factory reset my router?",
    a: "We don’t recommend a factory reset here, and we don’t publish a reset recipe — it can wipe your settings and make things worse. A gentle power off/on is usually enough, unless something relies on the line for care. If in doubt, contact support.",
  },
  {
    q: "What are my router’s login details?",
    a: "We don’t share default admin logins on this page. Use the official guide for your confirmed model, and set your own strong password rather than keeping a factory default.",
  },
  {
    q: "Can you fix my router remotely?",
    a: "Not from this page. We don’t remotely manage routers, change accounts or order replacements here. For those, use your account or contact support, where we can verify you first.",
  },
  {
    q: "I rely on my phone line for care — anything I should avoid?",
    a: "Yes — don’t restart, unplug or reset equipment blindly, and don’t rely on the line for 999 during a power cut (use a mobile). Use the assisted path from the safety check so we can help safely.",
  },
  {
    q: "Will I ever get perfect Wi-Fi everywhere?",
    a: "We can usually improve coverage, but real-world Wi-Fi depends on your home’s layout and construction, so we won’t promise flawless signal in every corner. Mesh can help in larger homes.",
  },
] as const;

export default function RoutersWifiFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="routers-wifi-faq-heading"
      className="scroll-mt-36 bg-white pt-[18px] pb-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Help &amp; answers
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="routers-wifi-faq-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Wi-Fi &amp; router, answered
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
                Let&rsquo;s improve things
              </h3>
              <p className="mt-[10px] mb-5 text-[14.5px] leading-[23.2px] text-[#C8D7E6]">
                Start with the safety check, work out if it&rsquo;s Wi-Fi or the service, then use
                the tips or the right route.
              </p>
              <Link
                href="#safety-first"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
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
            </div>

            <div className="relative aspect-[736/490] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/Images/routers-wifi/faq-routers-wifi.webp"
                alt="Wireless router glowing softly on a wooden table inside a bright living room"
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
                      id={`rw-faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`rw-faq-panel-${idx}`}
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
                              ? "/Images/routers-wifi/icons/faq-close-white.svg"
                              : "/Images/routers-wifi/icons/faq-plus-navy.svg"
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
                    id={`rw-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`rw-faq-btn-${idx}`}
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
