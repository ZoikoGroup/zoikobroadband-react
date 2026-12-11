"use client";

import { useId, useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { SectionHeader } from "./ui";

type Topic = "coverage" | "technology" | "speed" | "checking" | "switching";

const TOPICS: { id: "all" | Topic; label: string }[] = [
  { id: "all", label: "All" },
  { id: "coverage", label: "Coverage" },
  { id: "technology", label: "Technology" },
  { id: "speed", label: "Speed" },
  { id: "checking", label: "Checking" },
  { id: "switching", label: "Switching & moving" },
];

const FAQS: { q: string; a: string; topic: Topic }[] = [
  {
    topic: "coverage",
    q: "What does “broadband coverage” mean?",
    a: "Coverage describes where a broadband network has been built and which technology reaches an area. It’s a general picture: whether you can actually order a service depends on the connection to your individual property, which is why a property-level address check is the only reliable answer.",
  },
  {
    topic: "coverage",
    q: "Does one postcode get the same broadband for every home?",
    a: "Not always. A postcode can cover dozens of properties served by different cabinets, lines or build phases. One home may have full fibre while a neighbour only has part fibre, so always check your exact address rather than relying on a postcode.",
  },
  {
    topic: "coverage",
    q: "If Zoiko isn’t available at my address, is there no broadband at all?",
    a: "No. A result for Zoiko only tells you what we can offer at that property. Other networks and providers may still serve your address, and networks keep expanding, so availability can change over time.",
  },
  {
    topic: "coverage",
    q: "Is a coverage map an order or a guarantee?",
    a: "No. Coverage maps and area information are illustrative. They don’t reserve a service, confirm a price or guarantee a speed. Only a completed address check and a confirmed order tell you what will be provided.",
  },
  {
    topic: "technology",
    q: "What is Full Fibre (FTTP)?",
    a: "Full Fibre, or Fibre to the Premises (FTTP), runs a fibre-optic cable all the way to your property. It doesn’t rely on the copper phone line, so it typically supports faster and more consistent speeds where it’s available.",
  },
  {
    topic: "technology",
    q: "What is Part Fibre (SOGEA)?",
    a: "Part Fibre uses fibre to the street cabinet, then the existing copper line for the final stretch to your home. SOGEA (Single Order Generic Ethernet Access) delivers this as a broadband-only line, without needing a traditional landline service. Speeds depend on line length and condition.",
  },
  {
    topic: "technology",
    q: "How do I know which technology I can get?",
    a: "An address check shows which technologies are available at your specific property — full fibre, part fibre, or neither. You can’t reliably tell from your street or postcode alone.",
  },
  {
    topic: "technology",
    q: "Do I need a phone line for broadband?",
    a: "Not for a landline phone service. Full fibre doesn’t use a copper phone line, and part fibre on SOGEA is a broadband-only line. If you want home calls, a digital phone service can run over your broadband connection instead.",
  },
  {
    topic: "speed",
    q: "Is the speed shown on a check guaranteed?",
    a: "No. Speeds shown during a check are estimates for your line. Your actual speed can vary with time of day, your equipment, Wi-Fi conditions and, for part fibre, the length and condition of the copper line.",
  },
  {
    topic: "speed",
    q: "Why might my real speed differ from the estimate?",
    a: "Common reasons include Wi-Fi interference or distance from the router, older devices, busy peak-time periods and, on part fibre, the line distance to the cabinet. A wired connection is the best way to measure what your line is delivering.",
  },
  {
    topic: "speed",
    q: "How much speed do I actually need?",
    a: "It depends on how many people and devices are online at once and what they’re doing — streaming, gaming, video calls or large uploads. Our “Which Speed Do I Need?” guide helps you estimate a sensible level before you check your address.",
  },
  {
    topic: "checking",
    q: "Why do you need my exact address?",
    a: "Availability is decided at property level, not by area. Your exact address lets us look up the line or fibre connection that serves your home, so the result reflects what can actually be offered there.",
  },
  {
    topic: "checking",
    q: "Does checking availability look up my account?",
    a: "No. An availability check looks up the network serving an address — it doesn’t sign you up, run a credit check or access an existing account.",
  },
  {
    topic: "checking",
    q: "My address isn’t listed — what should I do?",
    a: "New builds and recently changed addresses can take time to appear in address databases. Try alternative formats, such as a flat number or building name, and if it still isn’t listed, contact us and we can look into it for you.",
  },
  {
    topic: "checking",
    q: "What does a “planned” result mean?",
    a: "A planned result means a network build is expected for your area, but it isn’t live yet. Build plans can change or be delayed, so a planned result isn’t a promise of a service or a date. Check again later for an up-to-date answer.",
  },
  {
    topic: "switching",
    q: "Can I keep my broadband when I move home?",
    a: "Only if a suitable service is available at your new address. Coverage can be very different between properties, so check the new address before you move. Our Moving Home page explains the steps.",
  },
  {
    topic: "switching",
    q: "Will switching provider affect my coverage?",
    a: "Switching provider doesn’t change the physical network that reaches your property. What changes is which services and technologies that provider can offer over it — another reason to check your exact address first.",
  },
  {
    topic: "switching",
    q: "Does a result here commit me to anything?",
    a: "No. Reading these FAQs or running an address check doesn’t place an order or commit you to a contract. You only commit when you choose a plan and confirm an order.",
  },
];

export default function CoverageFaqBrowser() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<"all" | Topic>("all");
  const [open, setOpen] = useState<string | null>(null);
  const searchId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter(
      (f) =>
        (topic === "all" || f.topic === topic) &&
        (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)),
    );
  }, [query, topic]);

  return (
    <section
      id="browse-faqs"
      aria-labelledby="browse-faqs-heading"
      className="scroll-mt-36 bg-white px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14"
    >
      <SectionHeader
        id="browse-faqs-heading"
        eyebrow="Browse FAQs"
        title="Broadband coverage, answered"
        intro="Search a question or filter by topic. These are general explanations — check your address for what applies to you."
      />

      <div className="mx-auto mt-9 max-w-[800px]">
        <div className="relative mx-auto max-w-[540px]">
          <label htmlFor={searchId} className="sr-only">
            Search coverage questions
          </label>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coverage questions, e.g. full fibre, speed, postcode"
            className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-sm text-[#0E2F52] placeholder:text-slate-400 focus:border-[#0E2F52] focus:outline-none focus:ring-2 focus:ring-[#0E2F52]/15"
          />
        </div>

        <div role="group" aria-label="Filter by topic" className="mt-5 flex flex-wrap justify-center gap-2">
          {TOPICS.map((t) => {
            const active = topic === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(t.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                  active
                    ? "border-[#0E2F52] bg-[#0E2F52] text-white"
                    : "border-slate-300 bg-white text-[#0E2F52] hover:border-[#0E2F52]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {results.length > 0 ? (
          <ul className="mt-8 space-y-3">
            {results.map((f) => {
              const key = f.q;
              const idx = FAQS.indexOf(f);
              const isOpen = open === key;
              return (
                <li
                  key={key}
                  className={`rounded-xl border bg-white shadow-[0_1px_3px_rgba(14,47,82,0.06)] transition-colors ${
                    isOpen ? "border-[#F0B429] border-l-4" : "border-slate-200"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`cov-faq-btn-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`cov-faq-panel-${idx}`}
                      onClick={() => setOpen(isOpen ? null : key)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-[15px] font-semibold text-[#0E2F52] sm:text-base">{f.q}</span>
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
                    id={`cov-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`cov-faq-btn-${idx}`}
                    hidden={!isOpen}
                    className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[15px]"
                  >
                    {f.a}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-10 text-center">
            <p className="text-[15px] font-semibold text-[#0E2F52]">No questions match your search</p>
            <p className="mt-1 text-sm text-slate-500">Try a different word, or show all topics.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTopic("all");
              }}
              className="mt-4 cursor-pointer rounded-lg border border-[#0E2F52] px-4 py-2 text-sm font-semibold text-[#0E2F52] transition-colors hover:bg-[#0E2F52] hover:text-white"
            >
              Clear filters
            </button>
          </div>
        )}

        <p aria-live="polite" className="mt-6 text-center text-xs text-slate-500">
          {results.length} {results.length === 1 ? "question" : "questions"}
        </p>
      </div>
    </section>
  );
}
