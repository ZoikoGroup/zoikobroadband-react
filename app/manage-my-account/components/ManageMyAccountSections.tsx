"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  FileText,
  Info,
  Lock,
  Mail,
  Plus,
  ShieldCheck,
  UserRound,
  Wifi,
  X,
} from "lucide-react";

interface WhatYouCanDoItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly href: string;
}

interface SecurityCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SignInHelpCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AccountFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface AccountRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const WHAT_YOU_CAN_DO_ITEMS: readonly WhatYouCanDoItem[] = [
  {
    id: "your-plan-and-services",
    icon: Wifi,
    title: "Your plan & services",
    description:
      "See what you\u2019re on \u2014 broadband, phone, mobile or TV \u2014 and explore changes, confirmed before they take effect.",
    actionLabel: "Sign in to view",
    href: "#sign-in",
  },
  {
    id: "bills-and-payments",
    icon: CreditCard,
    title: "Bills & payments",
    description:
      "View bills, see what\u2019s due, and manage payment details. See Billing for the full breakdown.",
    actionLabel: "Go to Billing",
    href: "/payments-billing",
  },
  {
    id: "your-details",
    icon: UserRound,
    title: "Your details",
    description:
      "Update your contact details and address. We confirm changes before saving \u2014 some may need extra verification.",
    actionLabel: "Sign in to edit",
    href: "#sign-in",
  },
  {
    id: "security-and-sign-in",
    icon: Lock,
    title: "Security & sign-in",
    description:
      "Change your password and manage sign-in security. We\u2019ll verify sensitive changes.",
    actionLabel: "Security tips",
    href: "#security",
  },
  {
    id: "communication-preferences",
    icon: Mail,
    title: "Communication preferences",
    description:
      "Choose how we contact you and manage marketing choices \u2014 opt in or out at any time.",
    actionLabel: "Sign in to manage",
    href: "#sign-in",
  },
  {
    id: "orders-and-faults",
    icon: FileText,
    title: "Orders & faults",
    description:
      "Track an order or report and follow a fault. You can do these without signing in, using your reference.",
    actionLabel: "Track or report",
    href: "/track-your-order",
  },
] as const;

const SECURITY_CARDS: readonly SecurityCardItem[] = [
  {
    id: "verified-changes",
    icon: Lock,
    title: "Verified changes",
    description:
      "We confirm it\u2019s really you before showing details or making sensitive changes \u2014 and we confirm changes before they take effect.",
  },
  {
    id: "strong-sign-in",
    icon: ShieldCheck,
    title: "Strong sign-in",
    description:
      "Use a strong, unique password. Where available, extra sign-in security adds another layer of protection.",
  },
  {
    id: "never-ask-for-everything",
    icon: Info,
    title: "We\u2019ll never ask for everything",
    description:
      "We\u2019ll never ask for your full password or remote access out of the blue. If a message seems off, contact us through a verified route.",
  },
] as const;

const SIGN_IN_HELP_CARDS: readonly SignInHelpCardItem[] = [
  {
    id: "forgotten-password",
    icon: Lock,
    title: "Forgotten password",
    description:
      "Reset it securely using the email on your account \u2014 we\u2019ll send a link, never your actual password.",
  },
  {
    id: "no-account-yet",
    icon: Plus,
    title: "No account yet",
    description:
      "If you\u2019re a customer without an online account, you can create one, or we can help you set it up.",
  },
  {
    id: "business-and-delegated-access",
    icon: UserRound,
    title: "Business & delegated access",
    description:
      "Business accounts can have authorised users where approved. We verify authority before granting access.",
  },
] as const;

const ACCOUNT_FAQ_ITEMS: readonly AccountFaqItem[] = [
  {
    id: "why-dont-i-see-my-account-details-on-this-page",
    question: "Why don\u2019t I see my account details on this page?",
    answer:
      "Because your account is private. We only show your plan, bills and details once you\u2019re signed in and verified as you \u2014 never on a public page. This page explains what you can do and helps you sign in.",
  },
  {
    id: "can-i-change-my-plan-or-details-here",
    question: "Can I change my plan or details here?",
    answer:
      "You can sign in to view your account options and make changes safely. Changes are confirmed before they take effect, and sensitive updates may require extra verification.",
  },
  {
    id: "ive-forgotten-my-password-what-do-i-do",
    question: "I\u2019ve forgotten my password \u2014 what do I do?",
    answer:
      "Use the Forgotten password option to request a secure reset link sent to the email address on your account rather than your existing password.",
  },
  {
    id: "how-do-you-keep-my-account-secure",
    question: "How do you keep my account secure?",
    answer:
      "We verify your identity before showing account details or applying sensitive changes, confirm changes before they take effect, and never ask for your full password or unsolicited remote access.",
  },
  {
    id: "can-someone-else-manage-my-business-account",
    question: "Can someone else manage my business account?",
    answer:
      "Business accounts may allow authorised users where approved. Authority is verified before access is granted so account details stay protected.",
  },
  {
    id: "do-i-need-an-online-account-to-get-help",
    question: "Do I need an online account to get help?",
    answer:
      "No. You can contact support or use reference-based tools such as order tracking and fault reporting where available, with identity verification used to protect account data.",
  },
] as const;

const ACCOUNT_RELATED_PAGES: readonly AccountRelatedPageItem[] = [
  { title: "Sign in", href: "#sign-in" },
  { title: "Billing", href: "/payments-billing" },
  { title: "Track Your Order", href: "/track-your-order" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Security & Online Safety", href: "/security-online-safety" },
] as const;

export default function ManageMyAccountSections() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInStatus, setSignInStatus] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-dont-i-see-my-account-details-on-this-page",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleSignInSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setSignInStatus(
        "Enter both your email address and password to continue to sign-in verification.",
      );
      return;
    }

    setSignInStatus(
      `Sign-in verification requested for ${trimmedEmail}. Account details remain protected until authentication and verification complete.`,
    );
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Manage my account sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-16 lg:gap-24 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#sign-in"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Sign in
            </Link>
            <Link
              href="#what-you-can-do"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What you can do
            </Link>
            <Link
              href="#security"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Security
            </Link>
            <Link
              href="#sign-in-help"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Sign-in help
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
        aria-label="Your account is private — signed in and verified only"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Your account is private &mdash; signed in and verified only
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains what you can do in your account and helps you
                sign in. It doesn&apos;t show account data, bills or personal
                details here &mdash; those appear only when you&apos;re signed
                in and verified as you. Changes are controlled: we confirm them
                before they take effect, and sensitive changes may need extra
                verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="sign-in"
        aria-label="Sign in to your account"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SIGN IN
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Sign in to your account
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use your Zoiko sign-in to view your account and make changes.
              We&apos;ll verify it&apos;s you before showing anything.
            </p>
          </div>

          <form
            onSubmit={handleSignInSubmit}
            className="max-w-xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4"
          >
            <div>
              <label
                htmlFor="account-email-input"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Email
              </label>
              <input
                id="account-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <div>
              <label
                htmlFor="account-password-input"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Password
              </label>
              <input
                id="account-password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
              <div className="flex justify-end mt-1.5">
                <Link
                  href="#sign-in-help"
                  className="text-[11px] font-bold text-[#0A3A66] hover:underline"
                >
                  Forgotten password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer group"
            >
              <span>Sign in securely</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="text-center text-[11px] text-gray-400 leading-relaxed pt-1">
              New to Zoiko?{" "}
              <Link
                href="#sign-in-help"
                className="font-bold text-[#0A3A66] hover:underline"
              >
                Create an account or get help
              </Link>
              . We&apos;ll never ask for your full password by email or phone.
            </p>

            {signInStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {signInStatus}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="what-you-can-do"
        aria-label="Everything in one place"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT YOU CAN DO
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Everything in one place
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Once you&apos;re signed in, your account gives you a clear,
              accurate view &mdash; and safe ways to make changes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_YOU_CAN_DO_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-5">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:text-[#0E2F52] group"
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="security"
        aria-label="Keeping your account safe"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SECURITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Keeping your account safe
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Your account is protected, and we take verification seriously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECURITY_CARDS.map((card) => {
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
        id="sign-in-help"
        aria-label="Trouble signing in?"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SIGN-IN HELP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Trouble signing in?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              No dead ends &mdash; here&apos;s how to get back in or get set up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {SIGN_IN_HELP_CARDS.map((card) => {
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

          <div className="bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Prefer not to go online?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                You never have to use an online account to reach us. Contact
                support and we&apos;ll help, verifying your identity to protect
                your account.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Your account, answered"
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
              Your account, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to sign in?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Sign in to view your plan, bills and details, and make
                    changes safely. We verify it&apos;s you first, and nothing
                    shows until you&apos;re in.
                  </p>

                  <Link
                    href="#sign-in"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Sign in</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/4.png"
                  alt="Account dashboard analytics displayed on a laptop screen"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {ACCOUNT_FAQ_ITEMS.map((item) => {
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
            {ACCOUNT_RELATED_PAGES.map((page) => (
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
        aria-label="Sign in to manage your account"
        className="w-full bg-white py-20 px-4 sm:px-6 lg:px-8"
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
                  YOUR ACCOUNT
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Sign in to manage your
                <br />
                account
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                View your plan, bills, details and preferences, and make changes
                safely &mdash; all in one place. We verify it&apos;s you first,
                show your information only to you, and confirm changes before
                they take effect.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#sign-in"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#sign-in-help"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Sign-in help</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Private &amp; sign-in protected &mdash; no account details shown
                until you&apos;re signed in and verified.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
