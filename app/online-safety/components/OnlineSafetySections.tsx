"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Info,
  Lock,
  Mail,
  PhoneCall,
  Plus,
  Search,
  ShieldCheck,
  UserRound,
  Wifi,
  X,
} from "lucide-react";

interface ScamSignItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SecurityHabitItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ReportingRouteItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ChildrenSafetyItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SafetyFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SafetyRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const SCAM_SIGN_ITEMS: readonly ScamSignItem[] = [
  {
    id: "phishing-emails",
    icon: Mail,
    title: "Phishing emails",
    description:
      "Urgent threats, odd sender addresses, spelling errors, and links to \u201cverify\u201d or \u201creactivate\u201d. Don\u2019t click \u2014 go to the site directly.",
  },
  {
    id: "scam-texts-smishing",
    icon: PhoneCall,
    title: "Scam texts (smishing)",
    description:
      "Texts about a \u201cfailed payment\u201d, \u201crefund\u201d or \u201cdelivery\u201d with a link. Real companies don\u2019t ask you to confirm details via a text link.",
  },
  {
    id: "scam-calls",
    icon: ShieldCheck,
    title: "Scam calls",
    description:
      "Callers claiming your broadband is \u201ccompromised\u201d, asking for remote access or payment. Hang up and call back on a trusted number.",
  },
  {
    id: "fake-websites",
    icon: Search,
    title: "Fake websites",
    description:
      "Look-alike sites with slightly wrong addresses. Check the web address carefully, and type it yourself rather than following a link.",
  },
] as const;

const SECURITY_HABIT_ITEMS: readonly SecurityHabitItem[] = [
  {
    id: "strong-unique-passwords",
    icon: Lock,
    title: "Strong, unique passwords",
    description:
      "Use a different, strong password for each important account. A password manager helps \u2014 never reuse your email password elsewhere.",
  },
  {
    id: "turn-on-2-step-verification",
    icon: ShieldCheck,
    title: "Turn on 2\u2013step verification",
    description:
      "Where it\u2019s offered, two-step (2FA) verification adds a second check so a stolen password isn\u2019t enough on its own.",
  },
  {
    id: "keep-things-updated",
    icon: Clock,
    title: "Keep things updated",
    description:
      "Install updates for your devices, apps and router. Updates fix security holes that scammers rely on.",
  },
  {
    id: "think-before-you-click",
    icon: Search,
    title: "Think before you click",
    description:
      "Don\u2019t click links or open attachments you weren\u2019t expecting. Go to sites directly, and check who\u2019s really asking.",
  },
  {
    id: "secure-your-wifi",
    icon: Wifi,
    title: "Secure your Wi\u2013Fi",
    description:
      "Change default router passwords, keep firmware updated, and use your own strong Wi-Fi password. See Wi-Fi & Router Support.",
  },
  {
    id: "padlock-not-a-guarantee",
    icon: Lock,
    title: "A padlock isn\u2019t a safety guarantee",
    description:
      "A padlock or \u201chttps\u201d means the connection is encrypted \u2014 not that the site is genuine or safe. A VPN hides your network, but doesn\u2019t make every site trustworthy. Still check who you\u2019re really dealing with.",
  },
] as const;

const REPORTING_ROUTE_ITEMS: readonly ReportingRouteItem[] = [
  {
    id: "tell-zoiko",
    icon: PhoneCall,
    title: "Tell Zoiko",
    description:
      "If someone\u2019s impersonating us, or you\u2019re worried about your account, contact us through a verified route \u2014 the number on your bill or the Contact page. Use the form below to flag a suspicious message.",
  },
  {
    id: "suspicious-emails-and-texts",
    icon: Mail,
    title: "Suspicious emails & texts",
    description:
      "Forward phishing emails to the National Cyber Security Centre at report@phishing.gov.uk, and forward scam texts to 7726 (free). These are independent services.",
  },
  {
    id: "fraud-and-crime",
    icon: ShieldCheck,
    title: "Fraud & crime",
    description:
      "If you\u2019ve lost money or given away details, report it to Action Fraud (or Police Scotland in Scotland). If you\u2019re in immediate danger, call 999.",
  },
] as const;

const CHILDREN_SAFETY_ITEMS: readonly ChildrenSafetyItem[] = [
  {
    id: "talk-and-agree",
    icon: UserRound,
    title: "Talk and agree",
    description:
      "Open conversations help more than any single setting. Agree what\u2019s okay, and keep the door open to ask for help.",
  },
  {
    id: "use-parental-controls",
    icon: Calendar,
    title: "Use parental controls",
    description:
      "Devices, apps and networks offer controls to limit content and screen time. Set them up to suit your family.",
  },
  {
    id: "know-where-to-get-help",
    icon: Info,
    title: "Know where to get help",
    description:
      "Independent organisations offer specialist advice and reporting for online harms. We can point you to trusted resources.",
  },
] as const;

const SAFETY_FAQ_ITEMS: readonly SafetyFaqItem[] = [
  {
    id: "how-do-i-know-a-message-is-really-from-zoiko",
    question: "How do I know a message is really from Zoiko?",
    answer:
      "We\u2019ll never ask for your full password or PIN, request remote access, or demand urgent payment by gift card or transfer. If in doubt, don\u2019t act on the message \u2014 contact us using the number on your bill or this website.",
  },
  {
    id: "i-clicked-a-link-or-shared-details-what-now",
    question: "I clicked a link or shared details \u2014 what now?",
    answer:
      "Change any passwords you may have entered right away, contact your bank or card provider if payment details were involved, and reach out to us through a verified route so we can check your account safely.",
  },
  {
    id: "will-you-refund-money-lost-to-a-scam",
    question: "Will you refund money lost to a scam?",
    answer:
      "This page is safety guidance and education \u2014 not a fraud-refund policy or incident-response service. If money or payment details are involved, contact your bank or card provider and report to Action Fraud (or Police Scotland).",
  },
  {
    id: "where-do-i-forward-a-scam-email-or-text",
    question: "Where do I forward a scam email or text?",
    answer:
      "Forward phishing emails to report@phishing.gov.uk and forward scam texts to 7726 (free) where supported by your network.",
  },
  {
    id: "how-can-i-keep-my-children-safer-online",
    question: "How can I keep my children safer online?",
    answer:
      "Start with open conversations about what\u2019s okay online, configure device, app and network parental controls for your family, and use trusted specialist resources when you need advice.",
  },
  {
    id: "does-zoiko-protect-me-from-all-online-threats",
    question: "Does Zoiko protect me from all online threats?",
    answer:
      "No single service or setting can block every online threat. Combining strong passwords, 2FA, timely updates, careful link habits and official reporting routes helps reduce risk.",
  },
] as const;

const SAFETY_RELATED_PAGES: readonly SafetyRelatedPageItem[] = [
  { title: "Report something", href: "#report-it" },
  { title: "Wi-Fi & Router Support", href: "/wifi-router-support" },
  { title: "Manage My Account", href: "/manage-my-account" },
  { title: "Contact Support", href: "/contact-support" },
  { title: "Privacy Notice", href: "/privacy-notice" },
  { title: "Customer FAQs", href: "/customer-faqs" },
] as const;

export default function OnlineSafetySections() {
  const [reporterName, setReporterName] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [whatHappened, setWhatHappened] = useState("");
  const [reportConsent, setReportConsent] = useState(false);
  const [reportStatus, setReportStatus] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "how-do-i-know-a-message-is-really-from-zoiko",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleReportSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!whatHappened.trim()) {
      setReportStatus(
        "Please describe the suspicious message or call (without passwords, PINs or card details) before submitting.",
      );
      return;
    }

    if (!reportConsent) {
      setReportStatus(
        "Please tick the confirmation box to agree to be contacted about this report.",
      );
      return;
    }

    setReportStatus(
      `Suspicious message report prepared${reporterEmail.trim() ? ` for ${reporterEmail.trim()}` : ""}. This helps us warn others and is not a fraud claim or refund request.`,
    );
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Online safety sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#what-well-never-ask"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What we&apos;ll never ask
            </Link>
            <Link
              href="#spot-a-scam"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Spot a scam
            </Link>
            <Link
              href="#protect-yourself"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Protect yourself
            </Link>
            <Link
              href="#report-it"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Report it
            </Link>
            <Link
              href="#children-online"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Children online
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
        id="what-well-never-ask"
        aria-label="Guidance and what Zoiko will never do"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto space-y-5">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Guidance and education &mdash; not a guarantee
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page helps you recognise and report scams and protect your
                account. It isn&apos;t a security product, a promise to prevent
                fraud, a refund policy, or an incident-response service, and the
                official reporting routes we mention are run by others &mdash;
                we can&apos;t guarantee they&apos;ll act, recover money, or that
                a report is formally logged. For anything about your account,
                always use a verified Zoiko route.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DCE8F5] border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Lock className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                What Zoiko will never do
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                We&apos;ll never ask for your full password or PIN, ask you to
                install remote-access software, demand urgent payment by gift
                card or bank transfer, or pressure you to act immediately.
                We&apos;ll never email or text you a link and ask you to
                &ldquo;verify&rdquo; your details that way. If someone claiming
                to be Zoiko does any of this, it&apos;s not us &mdash; stop, and
                check with us through a route you trust (like the number on your
                bill or this website).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="spot-a-scam"
        aria-label="How to recognise a scam"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SPOT A SCAM
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How to recognise a scam
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Scams imitate real companies. These are common signs &mdash; if
              something feels off, it probably is.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SCAM_SIGN_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-5 leading-relaxed">
            When in doubt, stop. Don&apos;t click, don&apos;t pay, don&apos;t
            share details &mdash; and check with the company directly using a
            number or address you already trust.
          </p>
        </div>
      </section>

      <section
        id="protect-yourself"
        aria-label="Simple ways to stay secure"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PROTECT YOURSELF
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Simple ways to stay secure
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A few habits make a big difference &mdash; for your Zoiko account
              and online generally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECURITY_HABIT_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="report-it"
        aria-label="Where to report suspicious activity"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                REPORT IT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Where to report suspicious activity
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If you&apos;ve spotted or fallen for a scam, these are the right
              routes. The external services below are run by others &mdash;
              reporting helps, but we can&apos;t guarantee an outcome or a
              refund.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {REPORTING_ROUTE_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleReportSubmit}
            className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
              Flag a suspicious message that claims to be Zoiko
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="report-name-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="report-name-input"
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="report-email-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="report-email-input"
                  type="email"
                  value={reporterEmail}
                  onChange={(e) => setReporterEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="report-what-happened-textarea"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What happened?
              </label>
              <textarea
                id="report-what-happened-textarea"
                rows={3}
                value={whatHappened}
                onChange={(e) => setWhatHappened(e.target.value)}
                placeholder="Describe the message or call. Don't include passwords, PINs or card details."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <button
              type="button"
              aria-pressed={reportConsent}
              onClick={() => setReportConsent((prev) => !prev)}
              className="w-full rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 text-left cursor-pointer hover:border-gray-300 transition-colors"
            >
              <span
                aria-hidden="true"
                className={`w-4 h-4 rounded-sm mt-0.5 shrink-0 flex items-center justify-center border ${
                  reportConsent
                    ? "border-[#073763] bg-[#073763] text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {reportConsent && <Check className="w-3 h-3 stroke-[3]" />}
              </span>

              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  I agree to be contacted about this report
                </strong>{" "}
                We&apos;ll use your details only to look into this, in line with
                our Privacy Notice. This box is not pre-ticked.
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Send to our team</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                You&apos;ll get a reference. This helps us warn others &mdash;
                it isn&apos;t a fraud claim or a refund request.
              </span>
            </div>

            {reportStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {reportStatus}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="children-online"
        aria-label="Keeping children safer online"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CHILDREN ONLINE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Keeping children safer online
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              General guidance to help families. Every child and home is
              different, so treat these as a starting point.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHILDREN_SAFETY_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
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
        aria-label="Security & safety, answered"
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
              Security &amp; safety, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Spotted something?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    If a message claims to be Zoiko and asks you to act urgently
                    or share details, don&apos;t &mdash; flag it with us through
                    a verified route.
                  </p>

                  <Link
                    href="#report-it"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Report it</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full aspect-[446/269] rounded-3xl overflow-hidden">
                <Image
                  src="/Images/online-safety/online-safety-faq-security.webp"
                  alt="Security shield protecting people working on connected devices"
                  sizes="(min-width: 1024px) 446px, 100vw"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SAFETY_FAQ_ITEMS.map((item) => {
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
            {SAFETY_RELATED_PAGES.map((page) => (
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
        aria-label="Stay a step ahead of scammers"
        className="w-full bg-white pt-4 pb-20 px-4 sm:px-6 lg:px-8"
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
                  STAY SAFE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Stay a step ahead of
                <br />
                scammers
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Learn the signs, protect your account with strong sign-in and
                updates, and report anything suspicious through a verified
                route. We&apos;ll never ask for your full password or urgent
                payment &mdash; if a &ldquo;Zoiko&rdquo; message does, it
                isn&apos;t us.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#spot-a-scam"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Spot a scam</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#report-it"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Report something</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Guidance and education &mdash; not a security product, a
                fraud-refund policy, or an incident-response service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
