"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { SectionHeader } from "./ui";

const FAQS = [
  {
    q: "What’s in a Business Security Bundle?",
    a: "Secure connectivity as a base, plus protection options such as managed firewall, VPN, threat protection, backup and (where contracted) monitoring. The exact mix is designed with you and confirmed for your site — it isn’t a fixed box.",
  },
  {
    q: "Does this guarantee I won’t be hacked?",
    a: "No. No product or bundle can guarantee that. Each protection does a specific job and reduces risk; good security also depends on settings and habits such as strong passwords, MFA, updates and staff awareness.",
  },
  {
    q: "Do you monitor my network 24/7?",
    a: "Only if that is a confirmed, contracted part of your service. Any monitoring or support window is exactly what your contract includes — we won’t imply round-the-clock cover or response times that aren’t in your plan.",
  },
  {
    q: "Is this the same as cyber insurance or certification?",
    a: "No. A security bundle is a set of services. It isn’t insurance, and it isn’t a guarantee of regulatory compliance or certification. For complex or high-risk needs we can arrange a specialist review.",
  },
  {
    q: "I think I’m being attacked now — can you help?",
    a: "This page is for planning, not live incident response. Follow your own incident plan, contact your security provider and report it through the proper channels. Existing customers with a service-affecting issue should use their support route; for fraud or crime, report to the relevant authorities.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on your scope and site. Connectivity and each protection are priced for your needs (ex VAT), and your quote sets out the minimum term, any support window and what’s included before you order.",
  },
];

export default function SecurityFaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="security-faq-heading"
      className="scroll-mt-36 bg-white px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeader id="security-faq-heading" eyebrow="Help & answers" title="Business Security Bundle, answered" />

      <div className="mx-auto mt-12 grid max-w-[1162px] gap-8 lg:grid-cols-[446px_1fr] lg:gap-12">
        <div className="space-y-9">
          <div className="rounded-3xl bg-[linear-gradient(135deg,#0B2F5B_0%,#124A80_100%)] p-7 text-white">
            <h3 className="text-xl font-bold">Not sure what you need?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              Tell us what you&rsquo;re trying to protect and a specialist will plan a sensible, verified
              bundle &mdash; honest about what each service does. Nothing is ordered from this page.
            </p>
            <Link
              href="#plan-a-bundle"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
            >
              Plan a bundle
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative hidden aspect-[447/237] overflow-hidden rounded-3xl lg:block">
            <Image
              src="/Images/business-security-bundle/faq-security-shield-office.webp"
              alt="A glowing padlock shield surrounded by security icons in an office"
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
                    id={`sb-faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`sb-faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-[#0E2F52] sm:text-[17px]">{f.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        isOpen ? "bg-[#0E2F52] text-white" : "bg-[#E8F1FB] text-[#0E2F52]"
                      }`}
                    >
                      {isOpen ? <X aria-hidden className="h-3.5 w-3.5" /> : <Plus aria-hidden className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`sb-faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`sb-faq-btn-${i}`}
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
