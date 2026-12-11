"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CornerDownRight,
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

interface OneTouchSwitchCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WorthCheckingSwitchCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SwitchProcessStepItem {
  readonly stepBadge: string;
  readonly badgeClassName: string;
  readonly title: string;
  readonly description: string;
}

interface SwitchToZoikoFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SwitchToZoikoRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

interface SwitchToZoikoSectionsProps {
  onAddressSelect?: (address: FormattedAddress | null) => void;
  onAddressesFound?: (addresses: FormattedAddress[]) => void;
}

const ONE_TOUCH_SWITCH_CARDS: readonly OneTouchSwitchCardItem[] = [
  {
    id: "we-arrange-it",
    icon: CornerDownRight,
    title: "We arrange it",
    description:
      "Once you ask us to switch, we handle the move between providers. You don\u2019t contact your old provider to cancel.",
  },
  {
    id: "your-number-where-eligible",
    icon: PhoneCall,
    title: "Your number, where eligible",
    description:
      "The switch can keep your number \u2014 it isn\u2019t automatic, so we check eligibility. Don\u2019t cancel first, or you could lose it.",
  },
  {
    id: "youll-be-told-your-rights",
    icon: Calendar,
    title: "You'll be told your rights",
    description:
      "Before a switch, you\u2019ll get clear information about any charges or notice from your current provider, so you can decide.",
  },
] as const;

const WORTH_CHECKING_SWITCH_CARDS: readonly WorthCheckingSwitchCardItem[] = [
  {
    id: "availability-and-speed",
    icon: Wifi,
    title: "Availability & speed",
    description:
      "What you can get depends on your address. Any speed is an estimate, confirmed before you commit.",
  },
  {
    id: "your-current-contract",
    icon: Calendar,
    title: "Your current contract",
    description:
      "You may be in a minimum term with your old provider, with early-exit charges. You\u2019ll be told before the switch \u2014 check it.",
  },
  {
    id: "keeping-your-number",
    icon: PhoneCall,
    title: "Keeping your number",
    description:
      "Ask to keep it as part of the switch \u2014 don\u2019t cancel your old service first. See Keep My Number.",
  },
  {
    id: "your-phone-line",
    icon: AlertTriangle,
    title: "Your phone line",
    description:
      "If you rely on the line for care or telecare, tell us so we can keep cover in place through the switch.",
  },
] as const;

const SWITCH_PROCESS_STEPS: readonly SwitchProcessStepItem[] = [
  {
    stepBadge: "Step 1",
    badgeClassName: "bg-[#EAF2FB] text-[#0A3A66]",
    title: "You ask us to switch",
    description:
      "You start the switch with us. That\u2019s a request \u2014 it isn\u2019t a completed switch, and nothing has changed yet.",
  },
  {
    stepBadge: "Step 2",
    badgeClassName: "bg-[#FEF7E0] text-[#B06000]",
    title: "We arrange & confirm",
    description:
      "We check availability, set up the One Touch Switch, confirm number eligibility, and agree a date. We verify it\u2019s really you.",
  },
  {
    stepBadge: "Step 3",
    badgeClassName: "bg-[#E6F4EA] text-[#137333]",
    title: "Switch completes",
    description:
      "On the agreed date, your Zoiko service starts and your old service stops \u2014 you don\u2019t cancel it. Until then, nothing has switched.",
  },
] as const;

const SWITCH_TO_ZOIKO_FAQ_ITEMS: readonly SwitchToZoikoFaqItem[] = [
  {
    id: "do-i-need-to-cancel-my-current-provider",
    question: "Do I need to cancel my current provider?",
    answer:
      "No \u2014 with One Touch Switch, we arrange the move between providers, so you don\u2019t cancel your old one yourself. Cancelling first can mean losing your number, a gap in service, or double-charging.",
  },
  {
    id: "does-starting-a-switch-complete-it-straight-away",
    question: "Does starting a switch complete it straight away?",
    answer:
      "No. Starting a switch begins the arrangement and verification process \u2014 nothing switches until availability, details and an agreed date are confirmed with you.",
  },
  {
    id: "will-i-keep-my-phone-number",
    question: "Will I keep my phone number?",
    answer:
      "Often, yes where eligible \u2014 ask to keep it as part of the switch rather than cancelling your old service first, and we check eligibility before confirming.",
  },
  {
    id: "will-there-be-a-gap-in-my-service",
    question: "Will there be a gap in my service?",
    answer:
      "The switch process is designed so providers coordinate the move rather than you cancelling early yourself, though we do not promise a switch will be instant or without occasional extra checks.",
  },
  {
    id: "might-my-old-provider-charge-me-to-leave",
    question: "Might my old provider charge me to leave?",
    answer:
      "You may still be in a minimum term or have early-exit or notice terms with your old provider \u2014 check your current contract and review information provided before switching.",
  },
  {
    id: "i-rely-on-my-line-for-a-care-alarm-what-should-i-do",
    question: "I rely on my line for a care alarm \u2014 what should I do?",
    answer:
      "Tell us before you switch if anyone relies on the phone line for care or emergencies so we can plan to keep cover in place and avoid leaving a critical line without a safe arrangement.",
  },
] as const;

const SWITCH_TO_ZOIKO_RELATED_PAGES: readonly SwitchToZoikoRelatedPageItem[] = [
  { title: "Start a switch", href: "#start-a-switch" },
  { title: "Keep My Number", href: "/keep-my-number" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Moving Home", href: "/moving-home" },
  { title: "All Broadband Deals", href: "/all-broadband-deals" },
  {
    title: "Installation & Set-Up Guides",
    href: "/installation-setup-guides",
  },
] as const;

export default function SwitchToZoikoSections({
  onAddressSelect,
  onAddressesFound,
}: SwitchToZoikoSectionsProps) {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [switchPostcode, setSwitchPostcode] = useState("");
  const [currentProvider, setCurrentProvider] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [switchRequestMessage, setSwitchRequestMessage] = useState<
    string | null
  >(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "do-i-need-to-cancel-my-current-provider",
  );

  const handleSelectAddress = (address: FormattedAddress | null) => {
    setSelectedAddress(address);
    onAddressSelect?.(address);
    if (address?.postcode) {
      setSwitchPostcode(address.postcode);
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
      setError("Please enter your postcode to check availability.");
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

  const handleSwitchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!consent) {
      setSwitchRequestMessage(
        "Please tick the confirmation box to agree to be contacted about your switch.",
      );
      return;
    }

    setSwitchRequestMessage(
      `Switch request prepared${name.trim() ? ` for ${name.trim()}` : ""}${switchPostcode.trim() ? ` (${switchPostcode.trim().toUpperCase()})` : ""}. A request isn\u2019t a completed switch \u2014 please do not cancel your old provider yourself.`,
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Switch to Zoiko sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#check-availability"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Check availability
            </Link>
            <Link
              href="#one-touch-switch"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              One Touch Switch
            </Link>
            <Link
              href="#what-to-consider"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What to consider
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
            </Link>
            <Link
              href="#start-a-switch"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Start a switch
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
        aria-label="We arrange your switch — you don't cancel your old provider"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                We arrange your switch &mdash; you don&apos;t cancel your old
                provider
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                With One Touch Switch, your new provider (us) arranges the
                switch between providers. You don&apos;t need to contact your
                old provider to cancel &mdash; doing it yourself can mean losing
                your number, a gap in service, or being charged by both. We
                don&apos;t promise a switch date, guarantee you&apos;ll keep
                your number, or claim a switch will be seamless &mdash; we
                confirm what applies to you. Nothing is ordered from this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="check-availability"
        aria-label="Can you get Zoiko at your address?"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CHECK AVAILABILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Can you get Zoiko at your address?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Availability is decided per property. This is a service check
              &mdash; not a confirmed switch, and not a guarantee.
            </p>
          </div>

          <form
            onSubmit={handlePostcodeSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm"
          >
            <label
              htmlFor="switch-postcode-input"
              className="block text-xs font-bold text-[#0E2F52] mb-2"
            >
              Your postcode{" "}
              <span className="font-normal text-gray-400">
                &mdash; for example, SW1A 1AA
              </span>
            </label>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                id="switch-postcode-input"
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
                  Select your address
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
                      Selected address
                    </p>

                    <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                      {selectedAddress.display}
                    </p>

                    <p className="text-xs text-gray-600 mt-1">
                      Availability at this address is provisional &mdash;
                      nothing is ordered or switched until confirmed with you.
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
        id="one-touch-switch"
        aria-label="How One Touch Switch works"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ONE TOUCH SWITCH
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How One Touch Switch works
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The UK&apos;s switching process is designed so your new provider
              does the work &mdash; honestly, here&apos;s what that means.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {ONE_TOUCH_SWITCH_CARDS.map((card) => {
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

          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Honest about the process
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We won&apos;t promise a switch is instant or seamless, or
                guarantee a date. Occasionally a switch needs extra checks.
                We&apos;ll keep you informed and agree a date with you &mdash;
                we don&apos;t guess one.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="what-to-consider"
        aria-label="Worth checking before you switch"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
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
              Worth checking before you switch
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A switch is a fresh set-up. The exact detail is confirmed for you
              &mdash; we don&apos;t state figures or dates here.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORTH_CHECKING_SWITCH_CARDS.map((card) => {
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
        aria-label="Starting a switch isn't the same as switched"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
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
              Starting a switch isn&apos;t the same as
              <br />
              switched
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              So there are no surprises during the move.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SWITCH_PROCESS_STEPS.map((step) => (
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
            We won&apos;t show a switch as &ldquo;done&rdquo; from a request,
            guess a date, or promise a seamless switch &mdash; it&apos;s all
            confirmed with you.
          </p>
        </div>
      </section>

      <section
        id="safety"
        aria-label="Switching with a care alarm, telecare or digital voice"
        className="w-full bg-white py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                Switching with a care alarm, telecare or digital voice
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                If anyone relies on the phone line for care or emergencies, tell
                us before you switch. We&apos;ll plan to keep cover in place and
                won&apos;t leave a critical line without a safe arrangement. A
                digital phone may not work in a power cut &mdash; keep a charged
                mobile, and for emergencies call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="start-a-switch"
        aria-label="Start your switch to Zoiko"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                START A SWITCH
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Start your switch to Zoiko
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              This sends a request &mdash; it doesn&apos;t switch your service
              or set a date. We&apos;ll check availability, arrange the switch,
              confirm number eligibility and a date, and verify it&apos;s really
              you. Don&apos;t cancel your old provider.
            </p>
          </div>

          <form
            onSubmit={handleSwitchSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="switch-name-input-18"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="switch-name-input-18"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="switch-email-input-18"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="switch-email-input-18"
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
                  htmlFor="switch-form-postcode-input-18"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your postcode
                </label>
                <input
                  id="switch-form-postcode-input-18"
                  type="text"
                  value={switchPostcode}
                  onChange={(e) => setSwitchPostcode(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="switch-provider-input-18"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Current provider{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="switch-provider-input-18"
                  type="text"
                  value={currentProvider}
                  onChange={(e) => setCurrentProvider(e.target.value)}
                  placeholder="e.g. your current broadband provider"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="switch-notes-textarea-18"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Anything we should know?{" "}
                <span className="font-normal text-gray-400">
                  (including if you want to keep your number, and any care
                  dependency)
                </span>
              </label>
              <textarea
                id="switch-notes-textarea-18"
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
                  I agree to be contacted about my switch
                </strong>{" "}
                We&apos;ll use your details to arrange your switch and verify
                it&apos;s you, in line with our Privacy Notice. This box is not
                pre-ticked.
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Start my switch</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                A request, not a completed switch. We&apos;ll confirm
                availability and a date with you.
              </span>
            </div>

            {switchRequestMessage && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {switchRequestMessage}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Switching, answered"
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
              Switching, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to switch?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Check availability, then start your switch &mdash; we
                    arrange it with One Touch Switch. Don&apos;t cancel your old
                    provider; the switch handles it.
                  </p>

                  <Link
                    href="#start-a-switch"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start a switch</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/18.png"
                  alt="Upward glowing trend line and bar chart over a world map on a dark screen"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SWITCH_TO_ZOIKO_FAQ_ITEMS.map((item) => {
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
            {SWITCH_TO_ZOIKO_RELATED_PAGES.map((page) => (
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
        aria-label="Switch to Zoiko, the easy way"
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
                  MAKE THE SWITCH
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Switch to Zoiko, the easy
                <br />
                way
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Check availability, then start your switch &mdash; we arrange it
                with One Touch Switch, so you don&apos;t cancel your old
                provider and you keep your number where eligible. A request
                isn&apos;t a completed switch, and we won&apos;t promise a date
                or a seamless move.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check availability</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#start-a-switch"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Start a switch</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A request only &mdash; not a completed switch, with no date or
                figures stated here. Don&apos;t cancel your old provider. Not an
                emergency service: call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
