"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CircleX,
  FileText,
  Info,
  Loader2,
  Lock,
  PhoneCall,
  Plus,
  PlusCircle,
  Repeat,
  ShieldCheck,
  User,
  Wifi,
  X,
} from "lucide-react";

interface ServiceCapabilityCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly actionHref: string;
}

interface ChangeStepCardItem {
  readonly stepNumber: string;
  readonly badgeClass: string;
  readonly title: string;
  readonly description: string;
}

interface AccountSecurityCardItem {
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

const SERVICE_CAPABILITY_CARDS: readonly ServiceCapabilityCardItem[] = [
  {
    id: "your-broadband",
    icon: Wifi,
    title: "Your broadband",
    description:
      "See the broadband on your account \u2014 technology, plan and status. View your current service before you consider any change.",
    actionLabel: "Sign in to view",
    actionHref: "#sign-in",
  },
  {
    id: "your-digital-voice",
    icon: PhoneCall,
    title: "Your digital voice",
    description:
      "View your home or business phone service and its options. Any change to voice is handled carefully, with porting and safety checked.",
    actionLabel: "Sign in to view",
    actionHref: "#sign-in",
  },
  {
    id: "change-your-plan-or-options",
    icon: Repeat,
    title: "Change your plan or options",
    description:
      "Explore eligible changes and see a clear quote and impact before you request anything. A request isn\u2019t a confirmed change.",
    actionLabel: "How changes work",
    actionHref: "#how-changes-work",
  },
  {
    id: "add-or-remove-a-service",
    icon: PlusCircle,
    title: "Add or remove a service",
    description:
      "Where it\u2019s available to you, request to add or remove a service. We confirm eligibility, cost and any effect on your connection first.",
    actionLabel: "Sign in to request",
    actionHref: "#sign-in",
  },
  {
    id: "your-contract-and-price",
    icon: FileText,
    title: "Your contract & price",
    description:
      "Check your current term, the basis of what you\u2019re billed and VAT. Exact figures show once you\u2019re signed in \u2014 never on this public page.",
    actionLabel: "Sign in to view",
    actionHref: "#sign-in",
  },
  {
    id: "cancellation-and-switching",
    icon: CircleX,
    title: "Cancellation & switching",
    description:
      "Leaving or switching has its own steps, notice and any charges. We route you to the right safe path and never cease a service from here.",
    actionLabel: "See how it works",
    actionHref: "#how-changes-work",
  },
] as const;

const CHANGE_STEP_CARDS: readonly ChangeStepCardItem[] = [
  {
    stepNumber: "1",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "View",
    description:
      "See the service you\u2019re on and the actions available to you. Viewing changes nothing.",
  },
  {
    stepNumber: "2",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "Check & quote",
    description:
      "See eligibility, a clear quote, the new term and VAT, and any effect on your connection \u2014 before you decide.",
  },
  {
    stepNumber: "3",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "Consent",
    description:
      "Review a plain summary and confirm. We ask for an extra check for sensitive changes.",
  },
  {
    stepNumber: "4",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "Requested",
    description:
      "You get a reference once we\u2019ve received it. \u201cRequested\u201d isn\u2019t \u201cactive\u201d \u2014 it\u2019s still being set up.",
  },
  {
    stepNumber: "5",
    badgeClass: "bg-[#073763] text-white",
    title: "Scheduled & activated",
    description:
      "When it\u2019s scheduled and then activated, we confirm it. Only then has your service actually changed.",
  },
] as const;

const ACCOUNT_SECURITY_CARDS: readonly AccountSecurityCardItem[] = [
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
    id: "well-never-ask-for-everything",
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
    icon: User,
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
      "No \u2014 viewing, requesting and activating are separate steps. Once signed in and verified, you can review eligible options and quotes before confirming any change.",
  },
  {
    id: "ive-forgotten-my-password-what-do-i-do",
    question: "I\u2019ve forgotten my password \u2014 what do I do?",
    answer:
      "Use the Forgotten password option to request a secure reset link sent to the email address on your account \u2014 we never send your existing password.",
  },
  {
    id: "how-do-you-keep-my-account-secure",
    question: "How do you keep my account secure?",
    answer:
      "We verify your identity before displaying account data or processing sensitive changes, and we never ask for your full password or remote access out of the blue.",
  },
  {
    id: "can-someone-else-manage-my-business-account",
    question: "Can someone else manage my business account?",
    answer:
      "Business accounts can support authorised users where approved, and we verify authority before granting account access or allowing changes.",
  },
  {
    id: "do-i-need-an-online-account-to-get-help",
    question: "Do I need an online account to get help?",
    answer:
      "No \u2014 you never have to use an online account to reach support. Our team can help once we verify your identity to protect your account.",
  },
] as const;

const ACCOUNT_RELATED_PAGES: readonly AccountRelatedPageItem[] = [
  { title: "Log In to My Account", href: "#sign-in" },
  { title: "Billing & Payments", href: "/payments-billing" },
  { title: "Track Your Order", href: "/track-your-order" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Security & Online Safety", href: "/security-online-safety" },
] as const;

export default function ManageYourServicesSections() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInStatus, setSignInStatus] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-dont-i-see-my-account-details-on-this-page",
  );

  const handleSignInSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setSignInError(
        "Please enter both your email address and password to sign in.",
      );
      setSignInStatus(null);
      return;
    }

    setIsSigningIn(true);
    setSignInError(null);
    setSignInStatus(null);

    try {
      const response = await fetch("/api/account/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        message?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        setSignInError(
          payload?.message ||
            payload?.error ||
            "Unable to sign in right now. Please check your details or try again.",
        );
        return;
      }

      setSignInStatus(
        payload?.message ||
          "Sign-in request submitted. Account services and actions appear only after sign-in verification.",
      );
      setPassword("");
    } catch {
      setSignInError(
        "Unable to reach the sign-in service right now. Please try again shortly.",
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Manage your services sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-7 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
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
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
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
        aria-label="Sign in to manage your services"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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
              Sign in to manage your services
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use your Zoiko sign-in to view your services and request changes.
              We verify it&apos;s you first &mdash; your services and the
              actions you can take appear only once you&apos;re signed in.
            </p>
          </div>

          <form
            onSubmit={handleSignInSubmit}
            className="max-w-lg mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div>
              <label
                htmlFor="manage-services-email"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Email
              </label>
              <input
                id="manage-services-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={isSigningIn}
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="manage-services-password"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Password
              </label>
              <input
                id="manage-services-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                disabled={isSigningIn}
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66] disabled:opacity-60"
              />

              <div className="flex justify-end mt-1.5">
                <Link
                  href="#sign-in-help"
                  className="text-xs font-bold text-[#0A3A66] hover:underline"
                >
                  Forgotten password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSigningIn}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 disabled:opacity-70 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shadow-xs cursor-pointer group"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in securely</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

            {signInError && (
              <div
                role="alert"
                className="rounded-xl bg-[#FDF5F3] border border-[#F5D3CA] px-4 py-3 flex items-start gap-2.5 text-xs text-[#7C2D12] leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                <span>{signInError}</span>
              </div>
            )}

            {signInStatus && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {signInStatus}
              </div>
            )}

            <p className="text-[11px] text-gray-500 text-center leading-relaxed pt-1">
              New to Zoiko?{" "}
              <Link
                href="#sign-in-help"
                className="font-bold text-[#0E2F52] hover:underline"
              >
                Create an account or get help
              </Link>
              . We&apos;ll never ask for your full password by email or phone.
            </p>
          </form>
        </div>
      </section>

      <section
        id="what-you-can-do"
        aria-label="Your services, in your control"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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
              Your services, in your control
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Once you&apos;re signed in, you see the services on your account
              and the actions you&apos;re allowed to take. We only show changes
              that are actually available to you &mdash; nothing is changed
              until you confirm it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CAPABILITY_CARDS.map((card) => {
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

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4">
                      {card.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={card.actionHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:underline group"
                    >
                      <span>{card.actionLabel}</span>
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
        id="how-changes-work"
        aria-label="Requesting a change isn't the same as changing it"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW CHANGES WORK
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[36px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Requesting a change isn&apos;t the same as
              <br />
              changing it
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Every change to a service goes through clear steps. Nothing is
              changed just because your browser sent a request &mdash; a change
              is only made once it&apos;s accepted and confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {CHANGE_STEP_CARDS.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white border border-gray-200/90 rounded-2xl p-5 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`w-7 h-7 rounded-lg font-extrabold text-xs inline-flex items-center justify-center mb-4 ${step.badgeClass}`}
                  >
                    {step.stepNumber}
                  </span>

                  <h3 className="font-extrabold text-sm text-[#0E2F52] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#F5F8FC] border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Some changes affect your connection &mdash; and your phone
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Changing, adding, moving or stopping a service can mean an
                outage, an engineer visit, new equipment, a number-porting
                check, or a change to your digital voice line. If you rely on
                your phone line for a telecare or medical alarm, tell us before
                you request a change so we can keep you safe &mdash; don&apos;t
                rely on the line for 999 during a change, and keep a charged
                mobile to hand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="security"
        aria-label="Keeping your account safe"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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
              Keeping your account safe
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Your account is protected, and we take verification seriously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCOUNT_SECURITY_CARDS.map((card) => {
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
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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

          <div className="bg-[#F5F8FC] border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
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
        aria-label="Your account, answered"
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
                    Sign in to view your services and request changes safely. We
                    verify it&apos;s you first, nothing shows until you&apos;re
                    in, and a request is never a completed change.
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
                  src="/Images/mng/8.png"
                  alt="Glowing blue globe connected to network and security nodes"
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
        aria-label="Sign in to manage your services"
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
                  YOUR ACCOUNT
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Sign in to manage your
                <br />
                services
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
    </>
  );
}
