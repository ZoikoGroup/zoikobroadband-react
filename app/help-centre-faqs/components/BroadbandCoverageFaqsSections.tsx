"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, MapPin, Plus, Search, X } from "lucide-react";

type CoverageTopic =
  | "All"
  | "Coverage"
  | "Technology"
  | "Speed"
  | "Checking"
  | "Switching & moving";

interface CoverageFaqItem {
  readonly id: string;
  readonly topic: Exclude<CoverageTopic, "All">;
  readonly question: string;
  readonly answer: string;
}

interface RelatedGuideItem {
  readonly title: string;
  readonly href: string;
}

const COVERAGE_TOPICS: readonly CoverageTopic[] = [
  "All",
  "Coverage",
  "Technology",
  "Speed",
  "Checking",
  "Switching & moving",
] as const;

const COVERAGE_FAQS: readonly CoverageFaqItem[] = [
  {
    id: "what-does-broadband-coverage-mean",
    topic: "Coverage",
    question: "What does \u201cbroadband coverage\u201d mean?",
    answer:
      "Broadband coverage refers to the types of broadband connection and estimated speeds that can reach a street, cabinet or property. It is an indicator of what is available in an area rather than a confirmed order.",
  },
  {
    id: "does-one-postcode-get-the-same-broadband-for-every-home",
    topic: "Coverage",
    question: "Does one postcode get the same broadband for every home?",
    answer:
      "No. A postcode can cover multiple buildings or properties connected to different lines, cabinets or fibre routes, so availability and speeds can differ between neighbours.",
  },
  {
    id: "if-zoiko-isnt-available-at-my-address-is-there-no-broadband-at-all",
    topic: "Coverage",
    question:
      "If Zoiko isn\u2019t available at my address, is there no broadband at all?",
    answer:
      "Not necessarily. A result here only reflects general guidance or our checkable options for a property \u2014 other networks, connection types or providers may serve different properties.",
  },
  {
    id: "is-a-coverage-map-an-order-or-a-guarantee",
    topic: "Coverage",
    question: "Is a coverage map an order or a guarantee?",
    answer:
      "No. Coverage maps and general guides explain how availability works in broad terms. Only an exact address check and confirmed order details show what applies to your property.",
  },
  {
    id: "what-is-full-fibre-fttp",
    topic: "Technology",
    question: "What is Full Fibre (FTTP)?",
    answer:
      "Full Fibre (Fibre to the Premises) runs fibre-optic cable directly from the exchange or distribution point into your property, supporting higher, more consistent speeds than copper-based connections.",
  },
  {
    id: "what-is-part-fibre-sogea",
    topic: "Technology",
    question: "What is Part Fibre (SOGEA)?",
    answer:
      "Part Fibre uses fibre to the street cabinet and a copper line from the cabinet to your property (such as SOGEA broadband without a traditional bundled analogue voice line).",
  },
  {
    id: "how-do-i-know-which-technology-i-can-get",
    topic: "Technology",
    question: "How do I know which technology I can get?",
    answer:
      "Check your exact address rather than relying on a postcode alone. Line length, cabinet or fibre build status, and property wiring all affect which options are available.",
  },
  {
    id: "do-i-need-a-phone-line-for-broadband",
    topic: "Technology",
    question: "Do I need a phone line for broadband?",
    answer:
      "Not always. Many modern broadband services are delivered without a traditional legacy phone line, though exact requirements depend on the connection type available at your address.",
  },
  {
    id: "is-the-speed-shown-on-a-check-guaranteed",
    topic: "Speed",
    question: "Is the speed shown on a check guaranteed?",
    answer:
      "No. Speed figures shown during general guidance or initial checks are estimates, not a speed guarantee. Actual speeds depend on line characteristics, home setup and connected devices.",
  },
  {
    id: "why-might-my-real-speed-differ-from-the-estimate",
    topic: "Speed",
    question: "Why might my real speed differ from the estimate?",
    answer:
      "Wi-Fi distance, walls and interference, router placement, whether a device is wired or wireless, busy household usage, and internal wiring can all cause real-world speeds to vary.",
  },
  {
    id: "how-much-speed-do-i-actually-need",
    topic: "Speed",
    question: "How much speed do I actually need?",
    answer:
      "That depends on how many people are online at once and what you do \u2014 such as everyday browsing and email versus HD or 4K streaming, video calls, large downloads or working from home.",
  },
  {
    id: "why-do-you-need-my-exact-address",
    topic: "Checking",
    question: "Why do you need my exact address?",
    answer:
      "Availability and technology options are tied to the specific property or line record, not just the postcode. Your exact address lets a property check look up what applies to your home or business.",
  },
  {
    id: "does-checking-availability-look-up-my-account",
    topic: "Checking",
    question: "Does checking availability look up my account?",
    answer:
      "Checking availability is about whether a service can reach an address \u2014 it does not display private account data, bills or personal account details.",
  },
  {
    id: "my-address-isnt-listed-what-should-i-do",
    topic: "Checking",
    question: "My address isn\u2019t listed \u2014 what should I do?",
    answer:
      "New-build, subdivided or recently named properties can sometimes take time to appear in address databases. Check your postcode and property number carefully or contact support for help.",
  },
  {
    id: "what-does-a-planned-result-mean",
    topic: "Checking",
    question: "What does a \u201cplanned\u201d result mean?",
    answer:
      "A planned status indicates network work or build activity is intended or in progress rather than active and ready to order today, and timelines are not guaranteed until confirmed.",
  },
  {
    id: "can-i-keep-my-broadband-when-i-move-home",
    topic: "Switching & moving",
    question: "Can I keep my broadband when I move home?",
    answer:
      "Whether you can keep or transfer your service depends on what is available at your new exact address and any contract or move terms that apply to your plan.",
  },
  {
    id: "will-switching-provider-affect-my-coverage",
    topic: "Switching & moving",
    question: "Will switching provider affect my coverage?",
    answer:
      "Switching provider does not automatically change the physical line or fibre reaching your property, though available packages and speeds can differ by provider and address.",
  },
  {
    id: "does-a-result-here-commit-me-to-anything",
    topic: "Switching & moving",
    question: "Does a result here commit me to anything?",
    answer:
      "No. Browsing these FAQs or checking coverage does not commit you to a contract or place an order.",
  },
] as const;

const RELATED_GUIDES: readonly RelatedGuideItem[] = [
  { title: "Check Broadband Availability", href: "#check-address" },
  { title: "Full Fibre (FTTP)", href: "/full-fibre" },
  { title: "Part Fibre (SOGEA)", href: "/part-fibre" },
  { title: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
  {
    title: "Installation Availability",
    href: "/setup-installation",
  },
  { title: "All Broadband Deals", href: "/all-broadband-deals" },
] as const;

export default function BroadbandCoverageFaqsSections() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<CoverageTopic>("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return COVERAGE_FAQS.filter((item) => {
      const matchesTopic =
        selectedTopic === "All" || item.topic === selectedTopic;
      if (!matchesTopic) return false;

      if (!normalizedQuery) return true;

      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery) ||
        item.topic.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [searchQuery, selectedTopic]);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Broadband coverage FAQs sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-10 sm:gap-24 lg:gap-36 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#faqs"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Browse FAQs
            </Link>
            <Link
              href="#check-address"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Check your address
            </Link>
            <Link
              href="#related-guides"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Related guides
            </Link>
          </div>
        </div>
      </nav>

      <section
        aria-label="An explainer — not a coverage map or a quote"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                An explainer &mdash; not a coverage map or a quote
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page answers general coverage questions. It isn&apos;t a
                live availability check, and a coverage map or postcode
                doesn&apos;t confirm what you can order &mdash; availability is
                decided at your exact property and can differ between
                neighbours. Speeds mentioned are general and not guaranteed. For
                a real result, check your address.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Broadband coverage, answered"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                BROWSE FAQS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Broadband coverage, answered
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Search a question or filter by topic. These are general
              explanations &mdash; check your address for what applies to you.
            </p>
          </div>

          <div className="max-w-xl mx-auto mb-5">
            <label htmlFor="coverage-faq-search" className="sr-only">
              Search coverage questions
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="coverage-faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coverage questions, e.g. full fibre, speed, postcode"
                className="w-full rounded-xl border border-gray-200/90 bg-white pl-10 pr-4 py-3 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] shadow-2xs"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter FAQs by topic"
            className="flex flex-wrap items-center justify-center gap-2 mb-8"
          >
            {COVERAGE_TOPICS.map((topic) => {
              const isSelected = selectedTopic === topic;

              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#073763] text-white"
                      : "bg-white text-gray-600 border border-gray-200/90 hover:border-gray-300 hover:text-[#0E2F52]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((item) => {
              const isOpen = openFaqId === item.id;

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
                    onClick={() => handleToggleFaq(item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-bold text-xs sm:text-sm text-[#0E2F52] leading-snug">
                      {item.question}
                    </span>

                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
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
                    <div className="px-5 pb-4.5 pt-0.5 text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="bg-white border border-gray-200/90 rounded-2xl p-8 text-center space-y-3">
                <p className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                  No matching coverage questions found
                </p>
                <p className="text-xs text-gray-500">
                  Try another search term or switch back to All topics.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedTopic("All");
                  }}
                  className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-5">
            {filteredFaqs.length} questions
          </p>
        </div>
      </section>

      <section
        id="check-address"
        aria-label="Want a real answer for your property?"
        className="w-full bg-[#F5F8FC] pt-10 pb-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-[#DCE8F5] border-l-4 border-l-[#0A3A66] rounded-2xl p-6 sm:p-7 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Want a real answer for your property?
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  These FAQs explain how coverage works in general. To see what
                  can actually be offered at your home or business &mdash; full
                  fibre, part fibre, or neither &mdash; check your exact
                  address.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4.5 py-2.5 rounded-lg transition-colors group"
                >
                  <span>Check Broadband Availability</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/check-my-postcode"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-semibold text-xs px-4.5 py-2.5 rounded-lg transition-colors"
                >
                  <span>Address Checker</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="related-guides"
        aria-label="Related guides"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                KEEP EXPLORING
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
              Related guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {guide.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Understand coverage, then check your address"
        className="w-full bg-white pt-4 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#0D3B66] via-[#092C4E] to-[#061E36] text-white rounded-3xl px-6 py-12 sm:px-12 sm:py-14 overflow-hidden shadow-lg">
            <div
              className="pointer-events-none select-none hidden sm:block absolute -bottom-32 -right-24 w-[380px] h-[380px] rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <span className="h-[2px] w-7 bg-[#F5B82E]" />
                <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                  GET A REAL ANSWER
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Understand coverage,
                <br />
                then check your address
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                These FAQs explain how broadband coverage works. For what can
                actually be offered at your property &mdash; and an honest
                result if it can&apos;t &mdash; check your exact address.
                Nothing here confirms availability or an order.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check Broadband Availability</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#faqs"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Back to FAQs</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                General guidance only &mdash; not a live check, a quote, or a
                speed guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
