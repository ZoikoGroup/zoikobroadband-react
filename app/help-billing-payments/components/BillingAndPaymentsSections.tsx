"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Info,
  Lock,
  Phone,
  Plus,
  Receipt,
  ShieldCheck,
  Smartphone,
  User,
  UserPlus,
  X,
} from "lucide-react";

interface BillingActionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly href: string;
}

interface BillingPlainEnglishCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface QueryBillCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SafePaymentsCardItem {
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

interface BillingFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface BillingRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const BILLING_ACTION_CARDS: readonly BillingActionCardItem[] = [
  {
    id: "view-your-bills",
    icon: FileText,
    title: "View your bills",
    description:
      "See each bill, itemised, with the VAT basis shown. We don\u2019t display figures here \u2014 they\u2019re in your account.",
    ctaLabel: "Sign in to view",
    href: "#sign-in",
  },
  {
    id: "make-a-payment",
    icon: CreditCard,
    title: "Make a payment",
    description:
      "Pay securely when signed in. We never take a payment, or ask for your full card details, on a public page.",
    ctaLabel: "Sign in to pay",
    href: "#sign-in",
  },
  {
    id: "payment-method",
    icon: Clock,
    title: "Payment method",
    description:
      "View or update how you pay. Changes are verified to protect your account, and confirmed before they take effect.",
    ctaLabel: "Sign in to manage",
    href: "#sign-in",
  },
  {
    id: "payment-history",
    icon: Receipt,
    title: "Payment history",
    description:
      "See past payments and reconcile what you\u2019ve paid. Available in your account once verified.",
    ctaLabel: "Sign in to view",
    href: "#sign-in",
  },
  {
    id: "understand-vat-and-charges",
    icon: Info,
    title: "Understand VAT & charges",
    description:
      "How VAT and any charges work \u2014 in plain English. The exact basis for you is shown in your account and contract.",
    ctaLabel: "How billing works",
    href: "#how-billing-works",
  },
  {
    id: "query-a-bill",
    icon: AlertTriangle,
    title: "Query a bill",
    description:
      "Think something\u2019s wrong? Raise a billing concern and we\u2019ll look into it with the evidence.",
    ctaLabel: "Raise a concern",
    href: "#query-a-bill",
  },
] as const;

const BILLING_PLAIN_ENGLISH_CARDS: readonly BillingPlainEnglishCardItem[] = [
  {
    id: "your-billing-cycle",
    icon: Calendar,
    title: "Your billing cycle",
    description:
      "Bills are issued on a regular cycle set out in your contract. Your bill shows what you\u2019re paying for, itemised.",
  },
  {
    id: "how-you-pay",
    icon: CreditCard,
    title: "How you pay",
    description:
      "You can pay by the methods offered for your account \u2014 set up and managed securely when you\u2019re signed in.",
  },
  {
    id: "vat-basis",
    icon: Receipt,
    title: "VAT basis",
    description:
      "Consumer prices are shown including VAT; business prices are shown excluding VAT. Your bill states the basis clearly.",
  },
  {
    id: "price-changes",
    icon: Clock,
    title: "Price changes",
    description:
      "Prices can change in line with your contract terms. Any in-contract change and your rights are set out in the terms \u2014 we don\u2019t hide this.",
  },
] as const;

const QUERY_BILL_CARDS: readonly QueryBillCardItem[] = [
  {
    id: "sign-in-to-query",
    icon: Lock,
    title: "Sign in to query",
    description:
      "Raise it from your account so we can match it to your bills and look into it accurately. We verify it\u2019s you first.",
  },
  {
    id: "or-contact-support",
    icon: Phone,
    title: "Or contact support",
    description:
      "You can also raise a billing concern through Contact Support. We\u2019ll give you a reference and investigate.",
  },
  {
    id: "not-resolved-escalate",
    icon: Smartphone,
    title: "Not resolved? Escalate",
    description:
      "A billing dispute follows our complaints process, with independent ADR if it can\u2019t be resolved. See Complaints & Resolution.",
  },
] as const;

const SAFE_PAYMENTS_CARDS: readonly SafePaymentsCardItem[] = [
  {
    id: "verified-and-secure",
    icon: Lock,
    title: "Verified & secure",
    description:
      "We confirm it\u2019s really you before showing a bill or taking a payment, and payments are handled securely \u2014 never on a public page.",
  },
  {
    id: "we-never-ask-for-everything",
    icon: ShieldCheck,
    title: "We never ask for everything",
    description:
      "We\u2019ll never ask for your full card number or security code by email or phone, or for your full password. If a message seems off, don\u2019t act on it.",
  },
  {
    id: "watch-for-billing-scams",
    icon: Info,
    title: "Watch for billing scams",
    description:
      "Scam \u201coverdue bill\u201d or \u201crefund\u201d messages are common. Check your real balance only by signing in \u2014 not by following a link in a message. See Security & Online Safety.",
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
    icon: UserPlus,
    title: "No account yet",
    description:
      "If you\u2019re a customer without an online account, you can create one, or we can help you set it up.",
  },
  {
    id: "business-and-delegated-access",
    icon: User,
    title: "Business & delegated access",
    description:
      "Business accounts can have authorised users where approved. We verify authority before granting access.",
  },
] as const;

const BILLING_FAQ_ITEMS: readonly BillingFaqItem[] = [
  {
    id: "why-cant-i-see-my-bill-or-balance-here",
    question: "Why can\u2019t I see my bill or balance here?",
    answer:
      "Because your billing is private. We only show your bills, balance and payment details once you\u2019re signed in and verified as you \u2014 never on a public page. We also don\u2019t state prices or charges here; they\u2019re in your account and contract.",
  },
  {
    id: "can-i-pay-or-change-my-payment-method-here",
    question: "Can I pay or change my payment method here?",
    answer:
      "Not on this public page. Once you sign in and verify your account, you can view or update payment methods and pay securely.",
  },
  {
    id: "ive-forgotten-my-password-what-do-i-do",
    question: "I\u2019ve forgotten my password \u2014 what do I do?",
    answer:
      "Use the Forgotten password link on the sign-in form to request a secure reset link to your registered email address \u2014 we never send your actual password.",
  },
  {
    id: "how-do-you-keep-my-account-secure",
    question: "How do you keep my account secure?",
    answer:
      "We verify your identity before showing billing details or applying payment changes, process payments securely rather than on public pages, and never ask for your full card number, security code, or full password by email or phone.",
  },
  {
    id: "can-someone-else-manage-my-business-account",
    question: "Can someone else manage my business account?",
    answer:
      "Business accounts can support authorised or delegated users where approved, and we verify authority before granting access or making account changes.",
  },
  {
    id: "do-i-need-an-online-account-to-get-help",
    question: "Do I need an online account to get help?",
    answer:
      "No. You never have to use an online account to reach us \u2014 you can contact support and we will help after verifying your identity to protect your account.",
  },
] as const;

const BILLING_RELATED_PAGES: readonly BillingRelatedPageItem[] = [
  { title: "Sign in", href: "#sign-in" },
  { title: "Manage My Account", href: "/manage-my-account" },
  { title: "Track Your Order", href: "/track-your-order" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Contact Support", href: "/contact-us" },
  {
    title: "Security & Online Safety",
    href: "/security-online-safety",
  },
] as const;

export default function BillingAndPaymentsSections() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInStatus, setSignInStatus] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-cant-i-see-my-bill-or-balance-here",
  );

  const handleSignInSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setSignInStatus(
        "Enter your email and password to proceed to account verification.",
      );
      return;
    }
    setSignInStatus(
      `Sign-in check prepared for ${email.trim()}. Account bills and balances are only shown after verification.`,
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Billing and payments sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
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
        aria-label="Your billing is private — signed in and verified only"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Your billing is private &mdash; signed in and verified only
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains how billing and payments work and helps you
                sign in. It doesn&apos;t show any bill, balance, invoice, figure
                or payment detail &mdash; those appear only when you&apos;re
                signed in and verified as you. We don&apos;t state prices,
                charges, fees or dates here; they&apos;re confirmed in your
                account and your contract. Payments are taken securely, and we
                never ask for your full card number or security code by email or
                phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="sign-in"
        aria-label="Sign in to see your bills"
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
              Sign in to see your bills
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use your Zoiko sign-in to view your bills, balance and payment
              method, and to pay securely. We&apos;ll verify it&apos;s you
              before showing anything.
            </p>
          </div>

          <form
            onSubmit={handleSignInSubmit}
            className="max-w-md mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div>
              <label
                htmlFor="billing-signin-email"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Email
              </label>
              <input
                id="billing-signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <div>
              <label
                htmlFor="billing-signin-password"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Password
              </label>
              <input
                id="billing-signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />

              <div className="flex justify-end mt-1.5">
                <Link
                  href="#sign-in-help"
                  className="text-[11px] font-semibold text-[#0A3A66] hover:underline"
                >
                  Forgotten password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-lg transition-colors cursor-pointer group"
            >
              <span>Sign in securely</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {signInStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-3.5 py-2.5 text-xs text-[#0E2F52] leading-relaxed"
              >
                {signInStatus}
              </div>
            )}

            <p className="text-center text-[11px] text-gray-400 leading-relaxed pt-1">
              New to Zoiko?{" "}
              <Link
                href="#sign-in-help"
                className="font-semibold text-[#0A3A66] hover:underline"
              >
                Create an account or get help.
              </Link>{" "}
              We&apos;ll never ask for your full password by email or phone.
            </p>
          </form>
        </div>
      </section>

      <section
        id="what-you-can-do"
        aria-label="Billing, in one place"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT YOU CAN DO
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Billing, in one place
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Once you&apos;re signed in, you get a clear, accurate view of your
              billing &mdash; and secure ways to pay and manage it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BILLING_ACTION_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-5">
                      {card.description}
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:underline group"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="how-billing-works"
        aria-label="Billing & payments, in plain English"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW BILLING WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Billing &amp; payments, in plain English
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              General guidance &mdash; your exact prices, dates and charges are
              in your account and contract, not stated here.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BILLING_PLAIN_ENGLISH_CARDS.map((card) => {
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
        id="query-a-bill"
        aria-label="Something not right on your bill?"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                QUERY A BILL
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Something not right on your bill?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Raise a billing concern and we&apos;ll investigate with the
              evidence. The quickest way is signed in, so we can see your
              account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUERY_BILL_CARDS.map((card) => {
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
        id="security"
        aria-label="Safe payments & billing"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SECURITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Safe payments &amp; billing
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Payments are taken securely, and we take verification seriously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAFE_PAYMENTS_CARDS.map((card) => {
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
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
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

          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Prefer not to go online?
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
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
        aria-label="Billing, answered"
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
              Billing, answered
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
                  src="/Images/hadera/19.png"
                  alt="Advisor reviewing billing records on dual monitors at an office desk"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {BILLING_FAQ_ITEMS.map((item) => {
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
            {BILLING_RELATED_PAGES.map((page) => (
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
