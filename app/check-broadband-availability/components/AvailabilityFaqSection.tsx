"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { SectionHeader } from "./ui";

const FAQS = [
  {
    q: "Why do you need my exact address?",
    a: "Broadband availability is decided at property level — neighbouring premises in the same postcode can differ. We resolve your exact address so the result is accurate, rather than guess from a postcode.",
  },
  {
    q: "It says not available — does that mean no broadband at all?",
    a: "No. It means we can’t offer broadband at that premises right now. Other providers or technologies may still serve your address, and network builds change over time.",
  },
  {
    q: "What do FTTP and SOGEA mean?",
    a: "FTTP (Fibre to the Premises, or full fibre) runs fibre all the way to your property. SOGEA (part fibre) uses fibre to the street cabinet and your copper line for the last stretch, as a broadband-only line with no landline needed.",
  },
  {
    q: "Is the speed shown guaranteed?",
    a: "No. Speeds are estimates for your line. Your actual speed depends on things like time of day, your equipment and Wi-Fi, and — for part fibre — the length and condition of the copper line. Estimates are confirmed before you order.",
  },
  {
    q: "Does this check look up my account?",
    a: "No. It only checks what can be offered at an address. It doesn’t access any account, resident or contract details, and it doesn’t run a credit check.",
  },
  {
    q: "Does a result mean I’ve ordered?",
    a: "No. A result is a service check, not an order or a contract. You only order when you choose a plan and confirm it separately.",
  },
];

export default function AvailabilityFaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="availability-faq-heading"
      className="scroll-mt-36 bg-white px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeader
        id="availability-faq-heading"
        eyebrow="Help & answers"
        title="Checking availability, answered"
      />

      <div className="mx-auto mt-12 grid max-w-[1152px] gap-8 lg:grid-cols-[446px_1fr] lg:gap-12">
        <div className="space-y-9">
          <div className="rounded-3xl bg-[linear-gradient(135deg,#0B2F5B_0%,#124A80_100%)] p-7 text-white">
            <h3 className="text-xl font-bold">Available at your home?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              A positive result is a start &mdash; you&rsquo;ll still confirm the plan, speed and price
              before you order. Nothing is ordered from this check.
            </p>
            <Link
              href="#check-availability"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
            >
              Check my address
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative hidden aspect-[446/296] overflow-hidden rounded-3xl lg:block">
            <Image
              src="/Images/check-broadband-availability/faq-connected-city-skyline.webp"
              alt="A city skyline at dusk with glowing Wi-Fi and device icons connected across buildings"
              fill
              sizes="446px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li
                key={f.q}
                className={`rounded-2xl border bg-white transition-colors ${
                  isOpen ? "border-[#F0B429] border-l-4" : "border-slate-200"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`cba-faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`cba-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-[#0E2F52] sm:text-[17px]">{f.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        isOpen ? "bg-[#0E2F52] text-white" : "bg-[#E8F1FB] text-[#0E2F52]"
                      }`}
                    >
                      {isOpen ? (
                        <X aria-hidden className="h-3.5 w-3.5" />
                      ) : (
                        <Plus aria-hidden className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={`cba-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`cba-faq-btn-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[15px]"
                >
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
