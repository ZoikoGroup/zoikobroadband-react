"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Home,
  Info,
  Loader2,
  MapPin,
  PhoneCall,
  Plus,
  Wifi,
  X,
} from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface WorthKnowingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface MoveProcessStepItem {
  readonly stepBadge: string;
  readonly badgeClassName: string;
  readonly title: string;
  readonly description: string;
}

interface MovingHomeFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface MovingHomeRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

interface MovingHomeSectionsProps {
  onAddressSelect?: (address: FormattedAddress | null) => void;
  onAddressesFound?: (addresses: FormattedAddress[]) => void;
}

const WORTH_KNOWING_CARDS: readonly WorthKnowingCardItem[] = [
  {
    id: "availability-may-differ",
    icon: Wifi,
    title: "Availability may differ",
    description:
      "Your new home might support a different technology or speed \u2014 or need a new install. We check it rather than assume.",
  },
  {
    id: "timing-and-any-term",
    icon: Calendar,
    title: "Timing & any term",
    description:
      "A move takes planning, and a new date is agreed with you \u2014 not guaranteed here. A move can affect your contract; we confirm what applies.",
  },
  {
    id: "keeping-your-number",
    icon: PhoneCall,
    title: "Keeping your number",
    description:
      "You may be able to keep your number, but it isn\u2019t automatic and can depend on the new area. See Keep My Number \u2014 don\u2019t assume it.",
  },
  {
    id: "renting-or-a-flat",
    icon: Home,
    title: "Renting or a flat?",
    description:
      "A new install may need a landlord\u2019s or freeholder\u2019s permission. It\u2019s worth checking early so there are no delays.",
  },
] as const;

const MOVE_PROCESS_STEPS: readonly MoveProcessStepItem[] = [
  {
    stepBadge: "Step 1",
    badgeClassName: "bg-[#EAF2FB] text-[#0A3A66]",
    title: "You request a move",
    description:
      "You tell us where and when you\u2019re moving. That\u2019s a request \u2014 it isn\u2019t a confirmed move, and nothing is booked yet.",
  },
  {
    stepBadge: "Step 2",
    badgeClassName: "bg-[#FEF7E0] text-[#B06000]",
    title: "We check & confirm",
    description:
      "We check availability at the new address, confirm what\u2019s possible, any term impact, and agree a date with you. We verify it\u2019s really you.",
  },
  {
    stepBadge: "Step 3",
    badgeClassName: "bg-[#E6F4EA] text-[#137333]",
    title: "Your move completes",
    description:
      "On the confirmed date, your service moves. Until then nothing has changed \u2014 a request isn\u2019t a completed move, and a date isn\u2019t set until it\u2019s agreed.",
  },
] as const;

const MOVING_HOME_FAQ_ITEMS: readonly MovingHomeFaqItem[] = [
  {
    id: "can-i-take-my-service-to-my-new-home",
    question: "Can I take my service to my new home?",
    answer:
      "Often, yes \u2014 but it depends on what\u2019s available at your new address, which can differ from your current one. We check it rather than assume. Start with the address check above.",
  },
  {
    id: "does-requesting-a-move-book-it-in",
    question: "Does requesting a move book it in?",
    answer:
      "No. Requesting a move starts a check and review with our team \u2014 nothing is booked or completed until availability, details and a date are agreed with you.",
  },
  {
    id: "will-i-keep-the-same-price-speed-and-number",
    question: "Will I keep the same price, speed and number?",
    answer:
      "Not automatically. Availability, speeds, terms and number retention depend on the new property and setup, and we confirm what applies once checked.",
  },
  {
    id: "when-will-my-service-be-working-at-the-new-place",
    question: "When will my service be working at the new place?",
    answer:
      "Your service moves on the confirmed date agreed with you rather than guessed in advance, including any needed installation or setup steps.",
  },
  {
    id: "i-rely-on-my-line-for-a-care-alarm-what-should-i-do",
    question: "I rely on my line for a care alarm \u2014 what should I do?",
    answer:
      "Tell us when you move so we can plan to keep cover in place and avoid leaving a critical line without a safe arrangement.",
  },
  {
    id: "what-if-i-rent-or-live-in-a-flat",
    question: "What if I rent, or live in a flat?",
    answer:
      "A new installation or line work at a rented property or flat may require landlord or freeholder permission, so checking early helps prevent delays.",
  },
] as const;

const MOVING_HOME_RELATED_PAGES: readonly MovingHomeRelatedPageItem[] = [
  { title: "Request a move", href: "#request-a-move" },
  { title: "Keep My Number", href: "/keep-my-number" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Change My Plan", href: "/change-my-plan" },
  {
    title: "Installation & Set-Up Guides",
    href: "/installation-setup-guides",
  },
  { title: "Contact Support", href: "/contact-us" },
] as const;

export default function MovingHomeSections({
  onAddressSelect,
  onAddressesFound,
}: MovingHomeSectionsProps) {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [movePostcode, setMovePostcode] = useState("");
  const [preferredMoveDate, setPreferredMoveDate] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [moveRequestMessage, setMoveRequestMessage] = useState<string | null>(
    null,
  );

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "can-i-take-my-service-to-my-new-home",
  );

  const handleSelectAddress = (address: FormattedAddress | null) => {
    setSelectedAddress(address);
    onAddressSelect?.(address);
    if (address?.postcode) {
      setMovePostcode(address.postcode);
    }
  };

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    handleSelectAddress(null);
    setError("");
  };

  const handlePostcodeSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedPostcode) {
      setError("Please enter your new address postcode to check availability.");
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    handleSelectAddress(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          postcode: trimmedPostcode,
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
        onAddressesFound?.([]);
        return;
      }

      setAddresses(data.addresses);
      onAddressesFound?.(data.addresses);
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

  const handleMoveRequestSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!consent) {
      setMoveRequestMessage(
        "Please tick the confirmation box to agree to be contacted about your move.",
      );
      return;
    }

    setMoveRequestMessage(
      `Move request prepared${name.trim() ? ` for ${name.trim()}` : ""}${movePostcode.trim() ? ` (${movePostcode.trim().toUpperCase()})` : ""}. A request isn\u2019t a confirmed move and no date is set until agreed with you.`,
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Moving home sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#check-new-address"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Check new address
            </Link>
            <Link
              href="#what-to-consider"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What to consider
            </Link>
            <Link
              href="#the-process"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The process
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
            </Link>
            <Link
              href="#request-a-move"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Request a move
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
        aria-label="A new address is a fresh check — not a guarantee"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A new address is a fresh check &mdash; not a guarantee
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Whether you can keep your service depends on what&apos;s
                available at your new address, which can differ from your
                current one. We don&apos;t assume you can move your service,
                promise a date or an engineer, guarantee you&apos;ll keep your
                number, or imply a refund. We confirm everything for your move
                &mdash; and nothing is ordered from this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="check-new-address"
        aria-label="Check availability at your new address"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CHECK NEW ADDRESS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Check availability at your new address
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Availability is decided per property, so your new home may offer
              something different. This is a service check &mdash; not a
              confirmed move, and not a guarantee.
            </p>
          </div>

          <form
            onSubmit={handlePostcodeSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm"
          >
            <label
              htmlFor="new-address-postcode-input"
              className="block text-xs font-bold text-[#0E2F52] mb-2"
            >
              New address postcode{" "}
              <span className="font-normal text-gray-400">
                &mdash; for example, SW1A 1AA
              </span>
            </label>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                id="new-address-postcode-input"
                type="text"
                value={postcode}
                onChange={handlePostcodeChange}
                placeholder="e.g. SW1A 1AA"
                autoComplete="postal-code"
                className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0A3A66] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <span>Find address</span>
                )}
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {addresses.length > 0 && (
              <div className="mt-4 bg-white text-[#0E2F52] rounded-2xl border border-gray-200 p-4 text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E2F52] mb-2.5">
                  Select your new address
                </p>

                <div className="max-h-56 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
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
                        onClick={() => handleSelectAddress(address)}
                        className={`w-full flex items-start gap-2.5 p-3 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-[#0A3A66] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                            {address.display}
                          </p>

                          <p className="text-xs text-gray-500 mt-0.5">
                            {[address.city, address.postcode]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                          {address.qualifier && (
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              {address.qualifier}
                            </p>
                          )}
                        </div>

                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedAddress && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-left text-[#0E2F52]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 mb-0.5">
                      Selected new address
                    </p>

                    <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                      {selectedAddress.display}
                    </p>

                    <p className="text-xs text-gray-600 mt-1">
                      Availability at this address is provisional &mdash;
                      nothing is ordered or booked until confirmed with you.
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectAddress(null)}
                      className="text-xs font-semibold text-[#0A3A66] hover:underline mt-1.5 cursor-pointer"
                    >
                      Change address
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="what-to-consider"
        aria-label="Worth knowing before you move"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT TO CONSIDER
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Worth knowing before you move
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A move is a fresh set-up at a new property. The exact detail is
              confirmed for your move &mdash; we don&apos;t state figures or
              dates here.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORTH_KNOWING_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed">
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
        id="the-process"
        aria-label="Requesting a move isn't the same as confirmed"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE PROCESS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Requesting a move isn&apos;t the same as
              <br />
              confirmed
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              So there are no surprises on moving day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOVE_PROCESS_STEPS.map((step) => (
              <div
                key={step.stepBadge}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold mb-5 ${step.badgeClassName}`}
                  >
                    {step.stepBadge}
                  </span>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-6 leading-relaxed">
            We won&apos;t show a move as &ldquo;done&rdquo; from a request,
            guess a date, or promise an engineer &mdash; it&apos;s all confirmed
            with you.
          </p>
        </div>
      </section>

      <section
        id="safety"
        aria-label="Moving with a care alarm, telecare or digital voice"
        className="w-full bg-[#F5F8FC] py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                Moving with a care alarm, telecare or digital voice
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                If anyone relies on the phone line for care or emergencies, tell
                us when you move. We&apos;ll plan to keep cover in place and
                won&apos;t leave a critical line without a safe arrangement. A
                digital phone may not work in a power cut &mdash; keep a charged
                mobile, and for emergencies call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="request-a-move"
        aria-label="Tell us about your move"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                REQUEST A MOVE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Tell us about your move
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              This sends a request &mdash; it doesn&apos;t move your service or
              set a date. We&apos;ll check your new address, confirm what&apos;s
              possible and agree a date, and verify it&apos;s really you.
            </p>
          </div>

          <form
            onSubmit={handleMoveRequestSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="move-name-input-17"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="move-name-input-17"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="move-email-input-17"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="move-email-input-17"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="move-postcode-input-17"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  New address postcode
                </label>
                <input
                  id="move-postcode-input-17"
                  type="text"
                  value={movePostcode}
                  onChange={(e) => setMovePostcode(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="move-date-input-17"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Preferred move date{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="move-date-input-17"
                  type="text"
                  value={preferredMoveDate}
                  onChange={(e) => setPreferredMoveDate(e.target.value)}
                  placeholder="e.g. early March"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="move-notes-textarea-17"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Anything we should know?{" "}
                <span className="font-normal text-gray-400">
                  (including any care dependency)
                </span>
              </label>
              <textarea
                id="move-notes-textarea-17"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us your situation, whether you want to keep your number, and any care dependency on your line (don't include passwords or card details)."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <label className="rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 text-left cursor-pointer hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="w-4 h-4 rounded-sm border-gray-300 text-[#073763] focus:ring-[#0A3A66] mt-0.5 shrink-0 cursor-pointer"
              />

              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  I agree to be contacted about my move
                </strong>{" "}
                We&apos;ll use your details to handle your move and verify
                it&apos;s you, in line with our Privacy Notice. This box is not
                pre-ticked.
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Send my move request</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                A request, not a confirmed move. We&apos;ll confirm availability
                and a date with you.
              </span>
            </div>

            {moveRequestMessage && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {moveRequestMessage}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Moving home, answered"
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
              Moving home, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Planning a move?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Check your new address, then send a move request &mdash;
                    we&apos;ll confirm what&apos;s possible, any term impact and
                    a date. Nothing&apos;s booked from a request alone.
                  </p>

                  <Link
                    href="#request-a-move"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Request a move</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/17.png"
                  alt="Handshake across a desk with a miniature house model during a home move"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {MOVING_HOME_FAQ_ITEMS.map((item) => {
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
            {MOVING_HOME_RELATED_PAGES.map((page) => (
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
        aria-label="Take your service with you, where it's available"
        className="w-full bg-[#F5F8FC] pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                  PLAN YOUR MOVE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Take your service with
                <br />
                you, where it&apos;s available
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Check your new address, then send a move request &mdash;
                we&apos;ll confirm what&apos;s possible, any term impact and a
                date, and keep any care line safe. A request isn&apos;t a
                confirmed move, availability can differ, and we won&apos;t
                promise a date or an engineer.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#check-new-address"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check your new address</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#request-a-move"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Request a move</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A request only &mdash; not a confirmed move, with no date or
                figures stated here. Not an emergency service: call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
