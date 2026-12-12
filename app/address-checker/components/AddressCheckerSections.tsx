"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleMinus,
  Info,
  Lock,
  MapPin,
  Plus,
  Search,
  Shield,
  X,
} from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface WhatThisDoesCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SafeByDesignCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AddressFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface AddressRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const WHAT_THIS_DOES_CARDS: readonly WhatThisDoesCardItem[] = [
  {
    id: "pinpoints-one-premises",
    icon: MapPin,
    title: "Pinpoints one premises",
    description:
      "It finds your exact address, including flats and sub-premises, so the next step isn\u2019t a guess from a postcode.",
  },
  {
    id: "isnt-a-broadband-check",
    icon: CircleMinus,
    title: "Isn\u2019t a broadband check",
    description:
      "A match doesn\u2019t tell you what broadband is available \u2014 that\u2019s a separate step you choose afterwards.",
  },
  {
    id: "shows-no-personal-data",
    icon: Shield,
    title: "Shows no personal data",
    description:
      "It never reveals who owns or lives at an address, or any account \u2014 just the address itself.",
  },
] as const;

const SAFE_BY_DESIGN_CARDS: readonly SafeByDesignCardItem[] = [
  {
    id: "no-occupant-details",
    icon: Lock,
    title: "No occupant details",
    description:
      "It won\u2019t show the current resident, a previous contract, or any account linked to an address.",
  },
  {
    id: "just-the-address",
    icon: Shield,
    title: "Just the address",
    description:
      "The result is only the standardised address \u2014 used to make later checks accurate.",
  },
  {
    id: "no-order-from-here",
    icon: Info,
    title: "No order from here",
    description:
      "Confirming an address isn\u2019t an order or a commitment. You decide the next step.",
  },
] as const;

const ADDRESS_FAQ_ITEMS: readonly AddressFaqItem[] = [
  {
    id: "what-does-the-address-checker-do",
    question: "What does the address checker do?",
    answer:
      "It helps you find and confirm one exact UK premises \u2014 including flats and units \u2014 from a postcode or manual entry. It standardises the address so later steps, like checking broadband, are accurate for your property.",
  },
  {
    id: "does-confirming-an-address-check-broadband",
    question: "Does confirming an address check broadband?",
    answer:
      "No. Confirming an address pinpoints the premises only; checking what broadband is available is a separate step you choose afterwards.",
  },
  {
    id: "my-flat-or-unit-isnt-listed-what-do-i-do",
    question: "My flat or unit isn\u2019t listed \u2014 what do I do?",
    answer:
      "You can enter your address manually \u2014 including flat, unit or sub-premises details \u2014 so your exact property details are recorded accurately.",
  },
  {
    id: "will-it-show-who-lives-at-an-address",
    question: "Will it show who lives at an address?",
    answer:
      "No. It never shows occupant details, ownership, previous contracts or account information \u2014 only the standardised address itself.",
  },
  {
    id: "why-does-the-exact-address-matter",
    question: "Why does the exact address matter?",
    answer:
      "Different flats, units or sub-premises within a building can have different line histories or installation setups, so pinpointing the exact premises prevents guesswork in later checks.",
  },
  {
    id: "does-this-create-an-order",
    question: "Does this create an order?",
    answer:
      "No. Finding or confirming an address does not place an order or create a commitment; you decide whether to check availability or take any next step.",
  },
] as const;

const ADDRESS_RELATED_PAGES: readonly AddressRelatedPageItem[] = [
  { title: "Find my address", href: "#find-your-address" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  {
    title: "Installation Availability",
    href: "/installation-availability",
  },
  { title: "Broadband Coverage FAQs", href: "/help-centre-faqs" },
  { title: "All Broadband Deals", href: "/all-broadband-deals" },
  { title: "Home Bundles", href: "/compare-home-bundles" },
] as const;

export default function AddressCheckerSections() {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "what-does-the-address-checker-do",
  );

  const handlePostcodeSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = postcode.trim().toUpperCase();

    if (!trimmed) {
      setError("Please enter a UK postcode.");
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    setSelectedAddress(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          postcode: trimmed,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to find addresses for this postcode.",
        );
      }

      if (!data.addresses || data.addresses.length === 0) {
        setError("No addresses found. Please check your postcode.");
        return;
      }

      setAddresses(data.addresses);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Address checker sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-16 lg:gap-24 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#find-your-address"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Find your address
            </Link>
            <Link
              href="#what-this-does"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What this does
            </Link>
            <Link
              href="#your-privacy"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your privacy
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
        aria-label="This finds an address — nothing more"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                This finds an address &mdash; nothing more
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                The address checker helps you pinpoint one exact UK premises, so
                later steps are accurate. A match isn&apos;t a broadband
                availability result, it doesn&apos;t confirm an order, and it
                never shows ownership, the current occupant or any account.
                Checking broadband is a separate step you choose afterwards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="find-your-address"
        aria-label="Enter your postcode, then choose your premises"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                FIND YOUR ADDRESS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Enter your postcode, then choose your
              <br />
              premises
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We&apos;ll list the matching addresses &mdash; including flats and
              units. Not listed? You can enter it manually.
            </p>
          </div>

          <form
            onSubmit={handlePostcodeSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-end gap-3.5">
              <div className="flex-1">
                <label
                  htmlFor="uk-postcode-input-22"
                  className="block text-xs text-gray-600 mb-2"
                >
                  <strong className="font-bold text-[#0E2F52]">
                    UK postcode
                  </strong>{" "}
                  &mdash; for example, SW1A 1AA
                </label>

                <input
                  id="uk-postcode-input-22"
                  type="text"
                  value={postcode}
                  onChange={(e) => {
                    setPostcode(e.target.value);
                    setAddresses([]);
                    setSelectedAddress(null);
                    setError("");
                  }}
                  placeholder="e.g. SW1A 1AA"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0A4A84] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 stroke-[2.2]" />
                <span>{loading ? "Searching..." : "Find addresses"}</span>
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-600 mt-3" role="alert">
                {error}
              </p>
            )}

            {addresses.length > 0 && (
              <div className="mt-4 max-h-56 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
                {addresses.map((address, index) => {
                  const isSelected =
                    selectedAddress?.id === address.id &&
                    selectedAddress?.uprn === address.uprn;

                  return (
                    <button
                      key={
                        address.id ||
                        address.uprn ||
                        `${address.display}-${index}`
                      }
                      type="button"
                      onClick={() => setSelectedAddress(address)}
                      className={`w-full p-3 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-blue-50 font-semibold"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <div>{address.display}</div>
                      <div className="text-[11px] text-gray-500 mt-0.5">
                        {[address.city, address.postcode]
                          .filter(Boolean)
                          .join(", ")}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {selectedAddress && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-3 flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-[#0E2F52]">
                  {selectedAddress.display}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAddress(null)}
                  className="font-semibold text-[#073763] hover:underline shrink-0 cursor-pointer"
                >
                  Change address
                </button>
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="what-this-does"
        aria-label="Address resolution, and nothing more"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT THIS DOES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Address resolution, and nothing more
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A precise, privacy-safe way to pinpoint one premises &mdash; so
              later steps are accurate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_THIS_DOES_CARDS.map((card) => {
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
        id="your-privacy"
        aria-label="Safe by design"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                YOUR PRIVACY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Safe by design
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Finding an address shouldn&apos;t expose anyone&apos;s
              information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAFE_BY_DESIGN_CARDS.map((card) => {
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
        aria-label="Address checker, answered"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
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
              Address checker, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Address confirmed?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Once you&apos;ve pinpointed your exact premises, check
                    broadband availability for it &mdash; that&apos;s the step
                    that shows what you can get.
                  </p>

                  <Link
                    href="#find-your-address"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Find my address</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/22.png"
                  alt="Colleagues collaborating over digital architectural and network analytics projections"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {ADDRESS_FAQ_ITEMS.map((item) => {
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
        aria-label="Related pages"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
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
            {ADDRESS_RELATED_PAGES.map((page) => (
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
        aria-label="Confirm your address, then check availability"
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
                  NEXT STEP
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Confirm your address,
                <br />
                then check availability
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Pinpoint your exact premises here, then check what broadband can
                be offered to it. Finding an address isn&apos;t a broadband
                check, shows no personal data, and isn&apos;t an order &mdash;
                it just makes the next step accurate.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#find-your-address"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Find my address</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Check broadband availability</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Address resolution only &mdash; not a broadband check, no
                personal data, and not an order.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
