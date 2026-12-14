"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  Info,
  Loader2,
  Lock,
  Monitor,
  Plus,
  ShieldCheck,
  SquarePen,
  X,
} from "lucide-react";

interface TrackStageCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface PrivacyCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TrackFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface TrackRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const TRACK_STAGE_CARDS: readonly TrackStageCardItem[] = [
  {
    id: "order-received",
    icon: Check,
    title: "Order received",
    description:
      "We've got your order and the details are being confirmed. Nothing is scheduled yet.",
  },
  {
    id: "being-set-up",
    icon: Clock,
    title: "Being set up",
    description:
      "Your service is being provisioned on the network, and any survey, appointment or equipment is arranged with you.",
  },
  {
    id: "install-activation",
    icon: Monitor,
    title: "Install / activation",
    description:
      "Installed or activated on the agreed date \u2014 self-install or engineer, as confirmed in your order.",
  },
  {
    id: "ready-to-use",
    icon: ShieldCheck,
    title: "Ready to use",
    description:
      "Live and verified. If you have voice, check it with an ordinary (non-999) call.",
  },
] as const;

const PRIVACY_CARDS: readonly PrivacyCardItem[] = [
  {
    id: "we-verify-its-yours",
    icon: Lock,
    title: "We verify it\u2019s yours",
    description:
      "We match the reference to the email on the order before showing anything \u2014 so order details aren\u2019t exposed to just anyone.",
  },
  {
    id: "read-only",
    icon: SquarePen,
    title: "Read-only",
    description:
      "Tracking shows progress \u2014 it doesn\u2019t change, cancel or reschedule anything. Changes go through support, verified.",
  },
  {
    id: "no-guessing",
    icon: Info,
    title: "No guessing",
    description:
      "We don\u2019t invent a status or a date. If something isn\u2019t known yet, we say so and point you to the next safe step.",
  },
] as const;

const TRACK_FAQ_ITEMS: readonly TrackFaqItem[] = [
  {
    id: "is-the-status-live-and-up-to-the-minute",
    question: "Is the status live and up to the minute?",
    answer:
      "It's a guide to where your order is, not a real-time feed. We show milestones and the next step, and we won't invent a status. For anything time-critical, contact support.",
  },
  {
    id: "can-you-give-me-an-exact-install-date-here",
    question: "Can you give me an exact install date here?",
    answer:
      "No \u2014 we don\u2019t show or promise an exact install or activation date on this page. Any appointment or activation date is agreed and confirmed directly with you on your order.",
  },
  {
    id: "why-do-you-ask-for-my-email-too",
    question: "Why do you ask for my email too?",
    answer:
      "We match your order reference against the email address on the order before displaying any details, helping keep your order information private and verified.",
  },
  {
    id: "can-i-change-or-cancel-my-order-here",
    question: "Can I change or cancel my order here?",
    answer:
      "No \u2014 order tracking is read-only. It doesn\u2019t modify, reschedule or cancel an order; any changes are handled through verified support.",
  },
  {
    id: "my-order-is-stuck-or-blocked-what-now",
    question: "My order is stuck or blocked \u2014 what now?",
    answer:
      "Occasionally a switch, address check or provisioning step needs extra verification or network checks. Contact support with your order reference so we can confirm the next safe step.",
  },
  {
    id: "what-if-i-rely-on-my-line-for-care",
    question: "What if I rely on my line for care?",
    answer:
      "Let support know right away if anyone relies on your line for care alarms, telecare or emergencies. We plan safely around critical lines and recommend keeping a charged mobile (call 999 in emergencies).",
  },
] as const;

const TRACK_RELATED_PAGES: readonly TrackRelatedPageItem[] = [
  { title: "Track my order", href: "#track-my-order" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Log In to My Account", href: "/login" },
  { title: "Billing & Payments", href: "/payments-billing" },
  { title: "Manage My Account", href: "/manage-my-account" },
] as const;

export default function TrackYourOrderSections() {
  const [orderReference, setOrderReference] = useState("");
  const [orderEmail, setOrderEmail] = useState("");
  const [isCheckingOrder, setIsCheckingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<{
    reference: string;
    email: string;
    message: string;
  } | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-the-status-live-and-up-to-the-minute",
  );

  const handleTrackOrderSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const cleanRef = orderReference.trim().toUpperCase();
    const cleanEmail = orderEmail.trim();

    if (!cleanRef || !cleanEmail) {
      setOrderError(
        "Please enter both your order reference (for example, ZO-123456) and the email address on the order.",
      );
      setLookupResult(null);
      return;
    }

    setIsCheckingOrder(true);
    setOrderError(null);
    setLookupResult(null);

    try {
      const response = await fetch("/api/orders/track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderReference: cleanRef,
          email: cleanEmail,
        }),
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          message?: string;
          error?: string;
        } | null;

        setOrderError(
          errorPayload?.message ||
            errorPayload?.error ||
            `We couldn\u2019t verify order ${cleanRef} with ${cleanEmail} right now. Check your order confirmation email or contact support.`,
        );
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        statusSummary?: string;
        message?: string;
      } | null;

      setLookupResult({
        reference: cleanRef,
        email: cleanEmail,
        message:
          data?.statusSummary ||
          data?.message ||
          "Order reference and email verified. Milestones are read-only and do not show a live clock or guaranteed date.",
      });
    } catch {
      setOrderError(
        "Unable to reach the order tracking service right now. Please try again shortly or contact support.",
      );
    } finally {
      setIsCheckingOrder(false);
    }
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Track your order sections"
        className="w-full bg-white border-b border-gray-200/80 text-[#0E2F52] font-sans antialiased overflow-x-hidden"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-14 lg:gap-20 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#track-my-order"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Track my order
            </Link>
            <Link
              href="#what-the-stages-mean"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The stages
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
        aria-label="A guide to progress — not a live clock or a promised date"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A guide to progress &mdash; not a live clock or a promised date
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Tracking shows your order&apos;s milestones and the next safe
                step. Statuses are a guide, not a real-time feed, and we
                don&apos;t show or promise an exact install or activation date
                here &mdash; timings are confirmed with you and governed by your
                order. We verify it&apos;s your order before showing any
                details, and nothing is changed from this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="track-my-order"
        aria-label="Enter your order reference"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                TRACK MY ORDER
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Enter your order reference
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We&apos;ll check it&apos;s your order using the email on it, then
              show your milestones. No account sign-in needed, and no details
              are shown until it&apos;s verified.
            </p>
          </div>

          <form
            onSubmit={handleTrackOrderSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="track-order-reference"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Order reference
                </label>
                <input
                  id="track-order-reference"
                  type="text"
                  value={orderReference}
                  onChange={(e) => setOrderReference(e.target.value)}
                  placeholder="e.g. ZO-123456"
                  disabled={isCheckingOrder}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="track-order-email"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email on the order
                </label>
                <input
                  id="track-order-email"
                  type="email"
                  value={orderEmail}
                  onChange={(e) => setOrderEmail(e.target.value)}
                  disabled={isCheckingOrder}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isCheckingOrder}
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 disabled:opacity-70 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shadow-xs cursor-pointer group"
              >
                {isCheckingOrder ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking order...</span>
                  </>
                ) : (
                  <>
                    <span>Show my order</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>

            {orderError && (
              <div
                role="alert"
                className="rounded-xl bg-[#FDF5F3] border border-[#F5D3CA] px-4 py-3 flex items-start gap-2.5 text-xs text-[#7C2D12] leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                <span>{orderError}</span>
              </div>
            )}

            {lookupResult && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3.5 text-xs text-[#0E2F52] space-y-1"
              >
                <p className="font-bold">
                  Order {lookupResult.reference} ({lookupResult.email})
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {lookupResult.message}
                </p>
              </div>
            )}

            <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed pt-0.5">
              We use the reference and email only to verify and show this order.
              Can&apos;t find your reference? It&apos;s in your order
              confirmation email &mdash; or{" "}
              <Link
                href="/contact-us"
                className="font-bold text-[#0E2F52] hover:underline"
              >
                contact support
              </Link>
              .
            </p>
          </form>
        </div>
      </section>

      <section
        id="what-the-stages-mean"
        aria-label="What each stage means"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE STAGES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What each stage means
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              So a status is clear &mdash; and so you know what&apos;s a
              milestone, not a promise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRACK_STAGE_CARDS.map((card) => {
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
        id="your-privacy"
        aria-label="Only your order, only to you"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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
              Only your order, only to you
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Tracking is identity-checked and read-only.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIVACY_CARDS.map((card) => {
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
        aria-label="Tracking your order, answered"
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
              Tracking your order, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Got your reference?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Enter your order reference and the email on it to see your
                    milestones and next step. Nothing is changed from here.
                  </p>

                  <Link
                    href="#track-my-order"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Track my order</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/track/1.png"
                  alt="Person viewing a map route on a laptop screen while tracking an order"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {TRACK_FAQ_ITEMS.map((item) => {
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
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            {TRACK_RELATED_PAGES.map((page) => (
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
        aria-label="See where your order is"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-6 pb-20 px-4 sm:px-6 lg:px-8"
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
                  STAY INFORMED
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                See where your order is
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Enter your order reference to follow its milestones and the next
                safe step. Statuses are a guide, not a live clock, and we
                don&apos;t promise a date here &mdash; anything time-critical
                goes through support, verified.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#track-my-order"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Track my order</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Contact support</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Read-only tracking &mdash; verified to you, a guide not a live
                clock, and no date promised here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
