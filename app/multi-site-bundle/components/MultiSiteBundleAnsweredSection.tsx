"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface MultiSiteFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const MULTI_SITE_FAQ_ITEMS: readonly MultiSiteFaqItem[] = [
  {
    id: "whats-in-a-multi-site-bundle",
    question: "What's in a Multi-site Bundle?",
    answer:
      "Per-site connectivity as the base, plus the services each location needs \u2014 business voice, mobile, backup, security and shared services. The mix is chosen per site and confirmed separately; it isn't a fixed package.",
  },
  {
    id: "do-all-sites-get-the-same-services",
    question: "Do all sites get the same services?",
    answer:
      "No. Each premises is reviewed on its own, so you can choose different connectivity, voice, mobile, backup and security options per location depending on what each site needs and what is available there.",
  },
  {
    id: "is-there-a-bundle-discount",
    question: "Is there a bundle discount?",
    answer:
      "We do not assume or imply an automatic bundle saving. Each site and service has its own confirmed cost (ex VAT), and any genuine saving is set out clearly in your quote before you commit.",
  },
  {
    id: "what-about-care-alarms-or-critical-lines-at-a-site",
    question: "What about care alarms or critical lines at a site?",
    answer:
      "If any site has care alarms, lifts, telecare, fire/intruder alarms or payment devices connected to a phone line \u2014 or you are not sure \u2014 flag it. We hold that site\u2019s readiness and arrange a specialist safety review before migrating anything essential.",
  },
  {
    id: "can-services-be-managed-across-sites",
    question: "Can services be managed across sites?",
    answer:
      "Where it helps and is suitable for your estate, shared services such as common call routing or central management can be included alongside your per-site connectivity.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "Costs depend on each site\u2019s location, availability and chosen services. Once we review your site list, we provide a clear itemised quote (ex VAT) showing one-off and ongoing costs per premises.",
  },
] as const;

export default function MultiSiteBundleAnsweredSection() {
  const [openId, setOpenId] = useState<string | null>(
    "whats-in-a-multi-site-bundle",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Multi-site Bundle, answered"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HELP &amp; ANSWERS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
            Multi-site Bundle, answered
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Prefer to talk it through?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  List your main sites and our business team will plan
                  availability, design and rollout with you. Nothing is ordered
                  from this page.
                </p>

                <Link
                  href="#plan-my-sites"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Plan my sites</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/multi/3.png"
                alt="Multi-site cloud architecture and connected business devices"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {MULTI_SITE_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all ${
                    isOpen
                      ? "bg-white border border-[#F59E0B]/70 border-l-4 border-l-[#F5B82E] shadow-xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] leading-snug">
                      {item.question}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0A3A66] text-white"
                          : "bg-[#EEF4FA] text-[#0A3A66]"
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
