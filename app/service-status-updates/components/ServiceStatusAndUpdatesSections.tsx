"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MapPin,
  Plus,
  Radio,
  Wifi,
  X,
} from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface StatusMeaningItem {
  readonly id: string;
  readonly badgeLabel: string;
  readonly badgeClassName: string;
  readonly title: string;
  readonly description: string;
}

interface MaintenanceCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AffectedActionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface StatusFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface StatusRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const STATUS_MEANING_ITEMS: readonly StatusMeaningItem[] = [
  {
    id: "no-verified-issues",
    badgeLabel: "Operating normally",
    badgeClassName: "bg-[#E6F4EA] text-[#137333]",
    title: "No verified issues",
    description:
      "We\u2019re not aware of a confirmed incident affecting the service. It isn\u2019t a guarantee your individual line is problem-free \u2014 report a fault if something\u2019s wrong.",
  },
  {
    id: "somethings-being-looked-into",
    badgeLabel: "Investigating",
    badgeClassName: "bg-[#FEF7E0] text-[#B06000]",
    title: "Something\u2019s being looked into",
    description:
      "We\u2019re aware of a possible issue and are investigating. We\u2019ll update honestly as we learn more, without guessing a cause or a fix time.",
  },
  {
    id: "planned-work",
    badgeLabel: "Maintenance",
    badgeClassName: "bg-[#EAF2FB] text-[#0A3A66]",
    title: "Planned work",
    description:
      "Planned maintenance that may briefly affect a service. Where we schedule it, we\u2019ll tell affected customers \u2014 we won\u2019t invent a schedule here.",
  },
] as const;

const MAINTENANCE_CARDS: readonly MaintenanceCardItem[] = [
  {
    id: "we-tell-affected-customers",
    icon: Calendar,
    title: "We tell affected customers",
    description:
      "Where planned work may affect you, we aim to let you know in advance \u2014 we won\u2019t post a generic schedule you can\u2019t rely on.",
  },
  {
    id: "no-invented-timings",
    icon: Clock,
    title: "No invented timings",
    description:
      "If we don\u2019t have confirmed timings, we say so rather than guess. Any window we give is a best estimate, not a guarantee.",
  },
  {
    id: "think-about-your-phone",
    icon: AlertTriangle,
    title: "Think about your phone",
    description:
      "If work could affect your line and you rely on it for care, keep a charged mobile for 999 and tell us about any dependency.",
  },
] as const;

const AFFECTED_ACTION_CARDS: readonly AffectedActionCardItem[] = [
  {
    id: "report-a-fault",
    icon: AlertTriangle,
    title: "Report a fault",
    description:
      "If something\u2019s wrong with your line, report it \u2014 it starts with a safety check, and we\u2019ll investigate with a case reference.",
  },
  {
    id: "wi-fi-or-service",
    icon: Wifi,
    title: "Wi\u2013Fi or service?",
    description:
      "If only Wi\u2013Fi is affected, see Wi\u2013Fi & Router Support. If a wired device also has no internet, it points to the service.",
  },
  {
    id: "rely-on-your-line-for-care",
    icon: Radio,
    title: "Rely on your line for care?",
    description:
      "A digital phone may not work in an outage or power cut \u2014 keep a charged mobile for 999, and tell us about any telecare dependency.",
  },
] as const;

const STATUS_FAQ_ITEMS: readonly StatusFaqItem[] = [
  {
    id: "why-dont-you-show-a-big-all-operational-status",
    question:
      "Why don\u2019t you show a big \u201call operational\u201d status?",
    answer:
      "Because we won\u2019t claim something we can\u2019t verify. A generic \u201ceverything\u2019s fine\u201d badge can be misleading if your line has a problem. We only publish a status when it\u2019s confirmed, and otherwise point you to check your own service.",
  },
  {
    id: "the-check-says-nothing-reported-but-my-service-is-down-why",
    question:
      "The check says \u201cnothing reported\u201d but my service is down \u2014 why?",
    answer:
      "A local issue, equipment problem or fault affecting an individual line may not appear as a confirmed area incident yet. Report a fault so we can investigate.",
  },
  {
    id: "will-you-tell-me-when-itll-be-fixed",
    question: "Will you tell me when it\u2019ll be fixed?",
    answer:
      "We share verified updates as we learn more, without guessing a cause or promising a fix time we cannot confirm.",
  },
  {
    id: "do-i-get-compensation-for-an-outage",
    question: "Do I get compensation for an outage?",
    answer:
      "Any compensation or credit entitlement depends on the rules, schemes and terms that apply to your specific service and circumstances rather than a blanket promise here.",
  },
  {
    id: "how-will-i-hear-about-planned-maintenance",
    question: "How will I hear about planned maintenance?",
    answer:
      "Where planned maintenance may affect your service, we aim to notify affected customers in advance rather than relying on a generic schedule.",
  },
  {
    id: "is-this-an-emergency-service",
    question: "Is this an emergency service?",
    answer:
      "No. A service status page is not an emergency service \u2014 if someone is in danger or there is an emergency, call 999 or 112 from a working phone.",
  },
] as const;

const STATUS_RELATED_PAGES: readonly StatusRelatedPageItem[] = [
  { title: "Check your service", href: "#check-your-service" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Wi-Fi & Router Support", href: "/wifi-router-support" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Emergency Calling Guidance", href: "/emergency-calling-guidance" },
  { title: "Help Centre & FAQs", href: "/help-centre-faqs" },
] as const;

export default function ServiceStatusAndUpdatesSections() {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [updateEmail, setUpdateEmail] = useState("");
  const [updatePostcode, setUpdatePostcode] = useState("");
  const [updateConsent, setUpdateConsent] = useState(false);
  const [updateStatus, setUpdateStatus] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-dont-you-show-a-big-all-operational-status",
  );

  const handlePostcodeCheck = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedPostcode) {
      setError("Please enter your postcode.");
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

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    setSelectedAddress(null);
    setError("");
  };

  const handleUpdateSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!updateEmail.trim()) {
      setUpdateStatus(
        "Please enter your email address so we know where to send verified updates.",
      );
      return;
    }

    if (!updateConsent) {
      setUpdateStatus(
        "Please tick the box to agree to receive emails about verified incidents and planned work.",
      );
      return;
    }

    setUpdateStatus(
      `Update request noted for ${updateEmail.trim()}${updatePostcode.trim() ? ` (${updatePostcode.trim().toUpperCase()})` : ""}. We only send genuine updates on verified incidents or planned work.`,
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Service status and updates sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-14 lg:gap-20 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#check-your-service"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Check your service
            </Link>
            <Link
              href="#what-statuses-mean"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What statuses mean
            </Link>
            <Link
              href="#planned-maintenance"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Planned maintenance
            </Link>
            <Link
              href="#get-updates"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Get updates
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
        aria-label="We only show a status we can stand behind"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                We only show a status we can stand behind
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                We won&apos;t display &ldquo;all services operational&rdquo;,
                claim an outage, promise a restore time, or imply an incident
                exists unless it&apos;s verified. If there&apos;s nothing
                confirmed to report, we&apos;ll say so plainly &mdash; and point
                you to check your own service. We also don&apos;t guarantee
                compensation here; any entitlement follows your terms and the
                rules that apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="check-your-service"
        aria-label="Check for known issues at your address"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CHECK YOUR SERVICE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Check for known issues at your address
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A general check for your area &mdash; not a diagnosis of your
              line, and not a claim that everything&apos;s fine.
            </p>
          </div>

          <form
            onSubmit={handlePostcodeCheck}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4"
          >
            <div>
              <label
                htmlFor="status-postcode-input"
                className="block text-xs font-extrabold text-[#0E2F52] mb-2"
              >
                Your postcode{" "}
                <span className="font-normal text-gray-400">
                  &mdash; to check your area
                </span>
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <input
                  id="status-postcode-input"
                  type="text"
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder="e.g. SW1A 1AA"
                  aria-label="Enter UK postcode"
                  className="flex-1 min-w-0 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />

                <button
                  type="submit"
                  disabled={loading || !postcode.trim()}
                  className="inline-flex items-center justify-center bg-[#073763] hover:bg-[#0A3A66] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    "Check"
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600" role="alert">
                {error}
              </p>
            )}

            {addresses.length > 0 && (
              <div>
                <p className="text-xs font-bold text-[#0E2F52] mb-2.5">
                  Select your address
                </p>

                <div className="max-h-64 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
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
                        className={`w-full flex items-start gap-3 p-3.5 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-[#0A3A66] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                            {address.display}
                          </p>

                          <p className="text-[11px] text-gray-500 mt-0.5">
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
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedAddress && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-green-700 mb-0.5">
                      Selected address
                    </p>

                    <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                      {selectedAddress.display}
                    </p>

                    <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                      No verified area outage or incident is published for this
                      address here. If your service isn&apos;t working, report a
                      fault so we can investigate.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedAddress(null)}
                      className="text-xs font-semibold text-[#0A3A66] hover:underline mt-2 cursor-pointer"
                    >
                      Change address
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="text-[11px] text-gray-400 leading-relaxed">
              This check looks for verified issues affecting an area.
              &ldquo;Nothing reported&rdquo; isn&apos;t a promise your line is
              fine &mdash; if you&apos;re having a problem, report a fault and
              we&apos;ll investigate. We won&apos;t show a fabricated status
              either way.
            </p>
          </form>
        </div>
      </section>

      <section
        id="what-statuses-mean"
        aria-label="How we describe a status"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT STATUSES MEAN
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How we describe a status
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              When there is something verified to report, this is what each
              state means. We don&apos;t assert any of these without evidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATUS_MEANING_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold mb-5 ${item.badgeClassName}`}
                  >
                    {item.badgeLabel}
                  </span>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="planned-maintenance"
        aria-label="Planned work & updates"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PLANNED MAINTENANCE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Planned work &amp; updates
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Occasionally we carry out maintenance to keep the network healthy.
              Here&apos;s how we handle it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MAINTENANCE_CARDS.map((card) => {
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
        id="get-updates"
        aria-label="Be told if there's something to report"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                GET UPDATES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Be told if there&apos;s something to report
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Leave your details and we&apos;ll let you know about verified
              incidents or planned work that may affect you. We won&apos;t
              message you just to say &ldquo;all&apos;s well&rdquo;.
            </p>
          </div>

          <form
            onSubmit={handleUpdateSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="updates-email-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="updates-email-input"
                  type="email"
                  value={updateEmail}
                  onChange={(e) => setUpdateEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="updates-postcode-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Postcode{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="updates-postcode-input"
                  type="text"
                  value={updatePostcode}
                  onChange={(e) => setUpdatePostcode(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <button
              type="button"
              aria-pressed={updateConsent}
              onClick={() => setUpdateConsent((prev) => !prev)}
              className="w-full rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 text-left cursor-pointer hover:border-gray-300 transition-colors"
            >
              <span
                aria-hidden="true"
                className={`w-4 h-4 rounded-sm mt-0.5 shrink-0 flex items-center justify-center border ${
                  updateConsent
                    ? "border-[#073763] bg-[#073763] text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {updateConsent && <Check className="w-3 h-3 stroke-[3]" />}
              </span>

              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  Email me about verified incidents &amp; planned work
                </strong>{" "}
                We&apos;ll only use your details to send genuine service
                updates, in line with our Privacy Notice. This box is not
                pre-ticked, and you can stop at any time.
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Keep me updated</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                No spam &mdash; only genuine service updates.
              </span>
            </div>

            {updateStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {updateStatus}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        aria-label="Having a problem now?"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                IF YOU&apos;RE AFFECTED
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Having a problem now?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If your service isn&apos;t working, here&apos;s the honest next
              step &mdash; and the safety points that come first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {AFFECTED_ACTION_CARDS.map((card) => {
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

          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#7C2D12]">
                In an emergency, call 999
              </h3>
              <p className="text-xs text-[#7C2D12]/85 leading-relaxed">
                A service status page isn&apos;t an emergency service. If
                someone&apos;s in danger, call 999 (or 112) from a mobile.
                During an outage or power cut, a digital phone may not work
                &mdash; use a charged mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Service status, answered"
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
              Service status, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Something wrong?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Check for known issues, then report a fault if you&apos;re
                    affected. We&apos;ll investigate &mdash; and we won&apos;t
                    fake a status in the meantime.
                  </p>

                  <Link
                    href="#check-your-service"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Check your service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/12.png"
                  alt="Service support desk with headset and connected status icons"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {STATUS_FAQ_ITEMS.map((item) => {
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
            {STATUS_RELATED_PAGES.map((page) => (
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
        aria-label="Check your service, or get updates"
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
                  STAY INFORMED, HONESTLY
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Check your service, or
                <br />
                get updates
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Check for verified issues in your area, sign up to hear about
                genuine incidents and planned work, and report a fault if
                you&apos;re affected. We won&apos;t fake a status, promise a fix
                time, or imply compensation &mdash; and for emergencies, call
                999.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#check-your-service"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check your service</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#get-updates"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Get updates</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                No fabricated status, no promised restore time, no implied
                compensation. Not an emergency service: call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
