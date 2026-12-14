"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Calendar,
  FileText,
  Info,
  KeyRound,
  List,
  Loader2,
  Lock,
  Monitor,
  Plus,
  Shield,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

interface SecurityControlCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly actionHref: string;
}

interface SessionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SecuritySafeCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface RecoveryCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SecurityFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SecurityRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const SECURITY_CONTROL_CARDS: readonly SecurityControlCardItem[] = [
  {
    id: "password",
    icon: Lock,
    title: "Password",
    description:
      "Change your password to a strong, unique one. We show whether it\u2019s available to change on your account \u2014 and we never display or email your actual password.",
    actionLabel: "Sign in to manage",
    actionHref: "#sign-in",
  },
  {
    id: "passkeys-and-two-step-sign-in",
    icon: KeyRound,
    title: "Passkeys & two-step sign-in",
    description:
      "Where your account supports it, add a passkey or an extra sign-in check. We only show methods that are actually set up for you.",
    actionLabel: "Sign in to set up",
    actionHref: "#sign-in",
  },
  {
    id: "backup-codes-and-recovery",
    icon: FileText,
    title: "Backup codes & recovery",
    description:
      "Keep a way back in if you lose a device. Recovery details are masked, and new codes are shown once \u2014 we never reveal an existing recovery contact.",
    actionLabel: "Sign in to view",
    actionHref: "#sign-in",
  },
  {
    id: "devices-and-active-sessions",
    icon: Monitor,
    title: "Devices & active sessions",
    description:
      "Review where you\u2019re signed in and sign out a session you don\u2019t recognise. We only show sessions we actually track \u2014 never a guessed device or precise location.",
    actionLabel: "How this works",
    actionHref: "#devices-and-sessions",
  },
  {
    id: "security-alerts",
    icon: Bell,
    title: "Security alerts",
    description:
      "See recent security events on your account and choose how we alert you. Important security notifications are always sent.",
    actionLabel: "Sign in to view",
    actionHref: "#sign-in",
  },
  {
    id: "delegated-access",
    icon: UserCheck,
    title: "Delegated access",
    description:
      "Business and authorised accounts can manage who has access, where approved. We verify authority before anyone is granted access.",
    actionLabel: "Sign in to manage",
    actionHref: "#sign-in",
  },
] as const;

const SESSION_CARDS: readonly SessionCardItem[] = [
  {
    id: "only-sessions-we-track",
    icon: Monitor,
    title: "Only sessions we track",
    description:
      "We list the sessions our systems actually record. We don\u2019t invent a device name, a map pin or an exact place \u2014 anything we can\u2019t verify, we don\u2019t show.",
  },
  {
    id: "sign-out-safely",
    icon: Shield,
    title: "Sign out safely",
    description:
      "You choose which session to end, and we confirm it\u2019s done. Signing out other sessions may ask you to sign in again on this one to protect your account.",
  },
  {
    id: "recent-security-events",
    icon: List,
    title: "Recent security events",
    description:
      "See a clear, redacted history of sign-ins and security changes on your account, so you can spot anything that wasn\u2019t you.",
  },
] as const;

const SECURITY_SAFE_CARDS: readonly SecuritySafeCardItem[] = [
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

const RECOVERY_CARDS: readonly RecoveryCardItem[] = [
  {
    id: "forgotten-password",
    icon: Lock,
    title: "Forgotten password",
    description:
      "Use \u201cForgotten password?\u201d and, if the account can receive recovery information, instructions are sent to it \u2014 never your actual password, and we never confirm whether an email is registered.",
  },
  {
    id: "lost-a-passkey-or-device",
    icon: Calendar,
    title: "Lost a passkey or device",
    description:
      "Use a backup code or another method set up on your account to get back in. If none is available, we\u2019ll guide you through a secure verified recovery.",
  },
  {
    id: "need-a-hand",
    icon: UserCheck,
    title: "Need a hand?",
    description:
      "You never have to use an online account to reach us. Contact support through a verified route and we\u2019ll help, verifying your identity to protect your account.",
  },
] as const;

const SECURITY_FAQ_ITEMS: readonly SecurityFaqItem[] = [
  {
    id: "why-dont-i-see-my-devices-or-security-details-on-this-page",
    question:
      "Why don\u2019t I see my devices or security details on this page?",
    answer:
      "Because your security information is private. Your devices, sessions and security options only appear once you\u2019re signed in and verified as you \u2014 never on a public page. We also never confirm whether an account exists from here.",
  },
  {
    id: "can-i-change-my-plan-or-details-here",
    question: "Can I change my plan or details here?",
    answer:
      "No \u2014 this page helps you sign in and explains the security options available once verified. Any account or service changes are handled inside your verified account or through support.",
  },
  {
    id: "ive-forgotten-my-password-what-do-i-do",
    question: "I\u2019ve forgotten my password \u2014 what do I do?",
    answer:
      "Select \u201cForgotten password?\u201d and, where recovery instructions can be sent, we\u2019ll send reset steps \u2014 never your actual password, and without confirming whether an email is registered.",
  },
  {
    id: "how-do-you-keep-my-account-secure",
    question: "How do you keep my account secure?",
    answer:
      "We verify your identity before showing account data or making sensitive changes, only display options and sessions actually tracked for your account, and never ask for your full password, one-time code or remote access out of the blue.",
  },
  {
    id: "can-someone-else-manage-my-business-account",
    question: "Can someone else manage my business account?",
    answer:
      "Where approved, business accounts can allow authorised users, and we verify authority before granting access or letting anyone make changes.",
  },
  {
    id: "do-i-need-an-online-account-to-get-help",
    question: "Do I need an online account to get help?",
    answer:
      "No \u2014 you never have to use an online account to get help. Contact support through a verified route and we\u2019ll assist after verifying your identity.",
  },
] as const;

const SECURITY_RELATED_PAGES: readonly SecurityRelatedPageItem[] = [
  { title: "Log In to My Account", href: "#sign-in" },
  { title: "Billing & Payments", href: "/payments-billing" },
  { title: "Track Your Order", href: "/track-your-order" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Security & Online Safety", href: "/security-online-safety" },
] as const;

export default function AccountSecuritySections() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInStatus, setSignInStatus] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-dont-i-see-my-devices-or-security-details-on-this-page",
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
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/accounts/login/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: trimmedEmail,
            password,
          }),
        },
      );

      const payload = (await response.json()) as {
        error?: string;
        token: string;
        user: unknown;
      };

      if (!response.ok) {
        setSignInError(payload.error || "Invalid credentials");
        return;
      }

      localStorage.setItem("token", payload.token);
      localStorage.setItem("user", JSON.stringify(payload.user));
      window.dispatchEvent(new Event("authChanged"));

      setSignInStatus("Logged in successfully!");
      setPassword("");
      router.push("/dashboard");
    } catch {
      setSignInError("Something went wrong");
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
        aria-label="Account security sections"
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
        aria-label="Sign in to manage your security"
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
              Sign in to manage your security
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use your Zoiko sign-in to reach your security settings. We verify
              it&apos;s you first &mdash; and for sensitive changes we may ask
              for an extra check. Your devices, sessions and security options
              appear only once you&apos;re signed in.
            </p>
          </div>

          <form
            onSubmit={handleSignInSubmit}
            className="max-w-lg mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div>
              <label
                htmlFor="account-security-email"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Email
              </label>
              <input
                id="account-security-email"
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
                htmlFor="account-security-password"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Password
              </label>
              <input
                id="account-security-password"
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
        aria-label="Your security controls"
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
              Your security controls
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Once you&apos;re signed in, you can manage how you sign in and
              keep your account safe. We show only the options actually
              available to your account &mdash; and ask for an extra check
              before sensitive changes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECURITY_CONTROL_CARDS.map((card) => {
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
        id="devices-and-sessions"
        aria-label="See where you're signed in"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                DEVICES &amp; SESSIONS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              See where you&apos;re signed in
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              When you&apos;re signed in, you can review your active sessions
              and sign out any you don&apos;t recognise. We show only what we
              can actually verify &mdash; never a guessed device, and never a
              precise location.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {SESSION_CARDS.map((card) => {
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
              <Shield className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Think someone else has access?
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                If you spot a sign-in or a change you didn&apos;t make, change
                your password and sign out other sessions from inside your
                account, then contact us only through a verified route from our
                site. We&apos;ll never ask you to share your password, a
                one-time code, or to grant remote access.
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
            {SECURITY_SAFE_CARDS.map((card) => {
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
        aria-label="Lost a device or locked out?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                LOST ACCESS &amp; RECOVERY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Lost a device or locked out?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              No dead ends &mdash; here&apos;s how to get back in safely,
              without exposing your account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {RECOVERY_CARDS.map((card) => {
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
                    Sign in to manage your password, passkeys, devices and
                    sessions. We verify it&apos;s you first, and sensitive
                    changes may need an extra check.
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
                  src="/Images/account-security/1.png"
                  alt="Glowing blue security shield and padlock over a dark circuit board"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SECURITY_FAQ_ITEMS.map((item) => {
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
            {SECURITY_RELATED_PAGES.map((page) => (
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
        aria-label="Sign in to manage your security"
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
                security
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
