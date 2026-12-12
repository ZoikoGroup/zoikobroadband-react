"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  ListFilter,
  Loader2,
  MapPin,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { FormattedAddress as CartFormattedAddress } from "@/app/context/CartContext";

interface ApiAddressCandidate {
  readonly id?: string;
  readonly uprn?: string;
  readonly display?: string;
  readonly city?: string;
  readonly postcode?: string;
  readonly qualifier?: string;
  readonly summaryLine?: string;
  readonly formattedAddress?: string;
  readonly addressLine1?: string;
  readonly addressLine2?: string;
  readonly town?: string;
}

interface AddressSearchResponse {
  readonly success?: boolean;
  readonly message?: string;
  readonly addresses?: readonly ApiAddressCandidate[];
  readonly results?: readonly ApiAddressCandidate[];
  readonly data?: readonly ApiAddressCandidate[];
  readonly error?: string;
}

interface MatchingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface PlanFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface PlanRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

interface FindYourPlanSectionsProps {
  onAddressSelect?: (address: CartFormattedAddress | null) => void;
  onAddressesFound?: (addresses: CartFormattedAddress[]) => void;
}

const MATCHING_CARDS: readonly MatchingCardItem[] = [
  {
    id: "address-first",
    icon: MapPin,
    title: "Address first",
    description:
      "We only show plans that can be offered at your exact premises \u2014 never from a postcode, and never guessed.",
  },
  {
    id: "filtered-not-scored",
    icon: ListFilter,
    title: "Filtered, not scored",
    description:
      "Your needs narrow the list to suitable plans and we rank by price. We don\u2019t invent a hidden \u201cbest for you\u201d score.",
  },
  {
    id: "the-basis-is-shown",
    icon: FileText,
    title: "The basis is shown",
    description:
      "Each plan shows its price, term, estimated speed basis and any install note \u2014 nothing hidden, and speeds are estimates.",
  },
] as const;

const PLAN_FAQ_ITEMS: readonly PlanFaqItem[] = [
  {
    id: "why-do-i-have-to-enter-my-address-first",
    question: "Why do I have to enter my address first?",
    answer:
      "Because plans and prices depend on what\u2019s available at your exact premises \u2014 flats and neighbours can differ. We only show plans that can actually be offered to you, rather than a generic list.",
  },
  {
    id: "is-this-an-ai-recommendation",
    question: "Is this an AI recommendation?",
    answer:
      "No. We filter plans that can be offered at your confirmed address against what you tell us about your home and rank eligible options by price \u2014 without inventing a hidden score.",
  },
  {
    id: "are-the-speeds-and-prices-guaranteed",
    question: "Are the speeds and prices guaranteed?",
    answer:
      "Speeds are estimates based on your address and setup, and prices include VAT with clear terms shown upfront so you can see the basis of each plan.",
  },
  {
    id: "what-if-nothing-fits-my-budget",
    question: "What if nothing fits my budget?",
    answer:
      "You can adjust your needs or budget preferences to see other plans available at your premises, with full terms and VAT-inclusive pricing clearly displayed.",
  },
  {
    id: "do-i-need-to-pick-the-fastest-plan",
    question: "Do I need to pick the fastest plan?",
    answer:
      "No. You can compare eligible plans by price, term, estimated speed basis and any installation notes to choose what suits your household or usage.",
  },
  {
    id: "does-this-place-an-order",
    question: "Does this place an order?",
    answer:
      "No. Finding or viewing eligible plans does not place an order or commit you to a contract.",
  },
] as const;

const PLAN_RELATED_PAGES: readonly PlanRelatedPageItem[] = [
  { title: "Start with my address", href: "#start-here" },
  { title: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
  { title: "All Broadband Deals", href: "/all-broadband-deals" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Compare Home Bundles", href: "/compare-home-bundles" },
  { title: "Address Checker", href: "/address-checker" },
] as const;

function getAddressLabel(addr: ApiAddressCandidate, index: number): string {
  if (addr.display && addr.display.trim()) {
    return addr.display.trim();
  }
  if (addr.summaryLine && addr.summaryLine.trim()) {
    return addr.summaryLine.trim();
  }
  if (addr.formattedAddress && addr.formattedAddress.trim()) {
    return addr.formattedAddress.trim();
  }
  const parts = [
    addr.addressLine1,
    addr.addressLine2,
    addr.town || addr.city,
    addr.postcode,
  ].filter((part): part is string => Boolean(part && part.trim()));

  return parts.length > 0 ? parts.join(", ") : `Matched premises ${index + 1}`;
}

function toFormattedAddress(
  addr: ApiAddressCandidate,
  index: number,
  fallbackPostcode: string,
): CartFormattedAddress {
  const display = getAddressLabel(addr, index);
  const resolvedPostcode = (addr.postcode || fallbackPostcode)
    .trim()
    .toUpperCase();
  const resolvedCity = (addr.city || addr.town || "").trim();

  return {
    ...(addr as unknown as CartFormattedAddress),
    id: addr.id || addr.uprn || `${display}-${index}`,
    uprn: addr.uprn || "",
    display,
    city: resolvedCity,
    postcode: resolvedPostcode,
    qualifier: addr.qualifier || "",
  };
}

export default function FindYourPlanSections({
  onAddressSelect,
  onAddressesFound,
}: FindYourPlanSectionsProps) {
  const [postcode, setPostcode] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [addresses, setAddresses] = useState<CartFormattedAddress[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedAddress, setSelectedAddress] =
    useState<CartFormattedAddress | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-do-i-have-to-enter-my-address-first",
  );

  const applySelectedAddress = (address: CartFormattedAddress | null) => {
    setSelectedAddress(address);
    onAddressSelect?.(address);
  };

  const handlePostcodeSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPostcode = postcode.trim().toUpperCase();

    if (!cleanedPostcode) {
      setSearchError(
        "Please enter a UK postcode (for example, SW1A 1AA) to search.",
      );
      setAddresses([]);
      applySelectedAddress(null);
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setHasSearched(true);
    setAddresses([]);
    applySelectedAddress(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postcode: cleanedPostcode }),
      });

      const payload = (await response.json()) as AddressSearchResponse;

      if (!response.ok || payload.success === false) {
        setAddresses([]);
        onAddressesFound?.([]);
        setSearchError(
          payload.message ||
            payload.error ||
            "Unable to look up addresses for that postcode right now. Please try again.",
        );
        return;
      }

      const rawList = Array.isArray(payload.addresses)
        ? payload.addresses
        : Array.isArray(payload.results)
          ? payload.results
          : Array.isArray(payload.data)
            ? payload.data
            : [];

      const formattedList = rawList.map((item, idx) =>
        toFormattedAddress(item, idx, cleanedPostcode),
      );

      setAddresses(formattedList);
      onAddressesFound?.(formattedList);

      if (formattedList.length === 0) {
        setSearchError(
          `No addresses were found for "${cleanedPostcode}". Check the postcode and try again.`,
        );
      }
    } catch {
      setAddresses([]);
      onAddressesFound?.([]);
      setSearchError(
        "Network error while searching for addresses. Please try again.",
      );
    } finally {
      setIsSearching(false);
    }
  };

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    setHasSearched(false);
    setSearchError(null);
    applySelectedAddress(null);
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Find your plan sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-16 lg:gap-24 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#start-here"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Start here
            </Link>
            <Link
              href="#how-matching-works"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How matching works
            </Link>
            <Link
              href="#your-plans"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your plans
            </Link>
            <Link
              href="#faqs"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              FAQs
            </Link>
          </div>
        </div>
      </nav>

      <section
        aria-label="Plans for your address — shown with their basis"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Plans for your address &mdash; shown with their basis
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This finds plans that can actually be offered at your exact
                address, filtered by what you tell us. It isn&apos;t a
                speculative recommender: we don&apos;t fabricate a plan, a
                price, or a &ldquo;best for you&rdquo; score from your answers.
                Each plan shows its price (incl VAT), term, estimated speed
                basis and any install note &mdash; and nothing is ordered here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="start-here"
        aria-label="Confirm your address first"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                START HERE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Confirm your address first
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We don&apos;t show plans from a postcode alone. Choose your exact
              premises, then tell us a little about your home.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
            <form
              onSubmit={handlePostcodeSubmit}
              className="flex flex-col sm:flex-row sm:items-end gap-3.5"
            >
              <div className="flex-1">
                <label
                  htmlFor="uk-postcode-input-23"
                  className="block text-xs text-gray-600 mb-2"
                >
                  <strong className="font-bold text-[#0E2F52]">
                    Your UK postcode
                  </strong>{" "}
                  &mdash; for example, SW1A 1AA
                </label>

                <input
                  id="uk-postcode-input-23"
                  type="text"
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder="e.g. SW1A 1AA"
                  autoComplete="postal-code"
                  disabled={isSearching}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                disabled={isSearching || !postcode.trim()}
                className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0A4A84] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSearching ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5 stroke-[2.2]" />
                    <span>Find address</span>
                  </>
                )}
              </button>
            </form>

            {searchError && (
              <div
                role="alert"
                className="rounded-xl bg-[#FDF5F3] border border-[#F5D3CA] px-4 py-3 flex items-start gap-2.5 text-xs text-[#7C2D12] leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                <span>{searchError}</span>
              </div>
            )}

            {hasSearched && !isSearching && addresses.length > 0 && (
              <div className="pt-2 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span className="font-bold text-[#0E2F52]">
                    Select your premises ({addresses.length}{" "}
                    {addresses.length === 1 ? "match" : "matches"})
                  </span>
                </div>

                <ul className="max-h-64 overflow-y-auto divide-y divide-gray-200/80 rounded-xl border border-gray-200/90 bg-white">
                  {addresses.map((addr, index) => {
                    const isSelected =
                      selectedAddress !== null &&
                      selectedAddress.id === addr.id &&
                      selectedAddress.uprn === addr.uprn &&
                      selectedAddress.display === addr.display;

                    return (
                      <li key={addr.id || `${addr.display}-${index}`}>
                        <button
                          type="button"
                          onClick={() => applySelectedAddress(addr)}
                          className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-[13px] transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#F5F8FC] text-[#0E2F52] font-bold"
                              : "text-gray-700 hover:bg-[#F5F8FC]/70"
                          }`}
                        >
                          <span className="flex items-start gap-2.5 min-w-0">
                            <MapPin className="w-3.5 h-3.5 text-[#0A3A66] shrink-0 mt-0.5" />
                            <span className="min-w-0">
                              <span className="block truncate">
                                {addr.display}
                              </span>
                              {[addr.city, addr.postcode].filter(Boolean)
                                .length > 0 && (
                                <span className="block text-[11px] text-gray-500 mt-0.5">
                                  {[addr.city, addr.postcode]
                                    .filter(Boolean)
                                    .join(", ")}
                                </span>
                              )}
                            </span>
                          </span>

                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-[#0A3A66] shrink-0" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {selectedAddress && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-emerald-50/80 border border-emerald-200 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Confirmed address
                    </p>
                    <p className="text-xs sm:text-[13px] font-bold text-[#0E2F52] truncate">
                      {selectedAddress.display}
                    </p>
                    <button
                      type="button"
                      onClick={() => applySelectedAddress(null)}
                      className="text-[11px] font-semibold text-[#073763] hover:underline mt-1 cursor-pointer"
                    >
                      Change address
                    </button>
                  </div>
                </div>

                <Link
                  href="#your-plans"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View eligible plans</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="how-matching-works"
        aria-label="Transparent, not a black box"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW MATCHING WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Transparent, not a black box
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              So you can trust what you see &mdash; and what you don&apos;t.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MATCHING_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Finding a plan, answered"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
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
              Finding a plan, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to start?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Confirm your exact address, then tell us about your home.
                    We&apos;ll show the plans that fit &mdash; with everything
                    on the table.
                  </p>

                  <Link
                    href="#start-here"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start with my address</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/23.png"
                  alt="Hand interacting with a glowing digital network and system architecture interface"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {PLAN_FAQ_ITEMS.map((item) => {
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

      <section
        id="your-plans"
        aria-label="Related pages"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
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
              Related pages
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLAN_RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Find a plan that fits your address and your home"
        className="w-full bg-white pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                  FIND YOUR FIT
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Find a plan that fits your
                <br />
                address and your home
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Confirm your exact address, tell us a little about your home,
                and we&apos;ll show the plans available to you &mdash; with
                prices, terms and the estimated speed basis on the table. No
                secret score, and nothing ordered.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#start-here"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start with my address</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#how-matching-works"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>How matching works</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Plan finder only &mdash; plans shown are eligible for your
                address, speeds are estimates, and nothing is ordered.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
