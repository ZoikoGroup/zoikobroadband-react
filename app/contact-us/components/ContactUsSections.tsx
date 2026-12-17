"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Briefcase,
  Clock,
  FileText,
  Info,
  Mail,
  MinusCircle,
  Phone,
  Shield,
  User,
} from "lucide-react";

interface UrgencyCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface VerifiedContactCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly highlight?: string;
  readonly description: string;
}

interface ComplaintCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AccessibilityContactCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ContactFormState {
  topic: string;
  name: string;
  email: string;
  phone: string;
  accountNumber: string;
  message: string;
  agreedToContact: boolean;
}

interface ContactFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ContactRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const URGENCY_CARDS: readonly UrgencyCardItem[] = [
  {
    id: "everyday-questions",
    icon: MinusCircle,
    title: "Everyday questions",
    description:
      "Billing, account changes, how things work, orders and general help. Use any contact channel or the message form \u2014 we\u2019ll route it to the right team.",
  },
  {
    id: "service-faults",
    icon: AlertTriangle,
    title: "Service faults",
    description:
      "Broadband down, phone not working, or an issue affecting your service. Report a fault any time, and tell us if you rely on your line for care \u2014 we\u2019ll prioritise a safety review.",
  },
] as const;

const VERIFIED_CONTACT_CARDS: readonly VerifiedContactCardItem[] = [
  {
    id: "by-phone",
    icon: Phone,
    title: "By phone",
    highlight: "+44 (0)20 7164 6399",
    description:
      "Mon\u2013Fri 08:00\u201320:00, Sat\u2013Sun 09:00\u201318:00. Standard call charges may apply; hours may vary on public holidays.",
  },
  {
    id: "by-email-online",
    icon: Mail,
    title: "By email / online",
    description:
      "Send a message with the form below, or use the online help centre. You can do this any time \u2014 we\u2019ll reply by email with a case reference.",
  },
  {
    id: "by-post",
    icon: Briefcase,
    title: "By post",
    description:
      "Write to us at our registered office. Company No. 15021457. For anything time-sensitive, phone or online is quicker.",
  },
] as const;

const COMPLAINT_CARDS: readonly ComplaintCardItem[] = [
  {
    id: "separate-route",
    icon: FileText,
    title: "A separate route",
    description:
      "Choose \u201cA formal complaint\u201d in the form, or tell us you want to raise one. We log it as a complaint with its own reference \u2014 not just a general query.",
  },
  {
    id: "tracked-to-resolution",
    icon: Clock,
    title: "Tracked to resolution",
    description:
      "We\u2019ll acknowledge it, keep you updated, and work to put things right. You\u2019ll have a reference to follow it.",
  },
  {
    id: "independent-escalation",
    icon: Shield,
    title: "Independent escalation",
    description:
      "If we reach deadlock, or your complaint isn\u2019t resolved within eight weeks, you may be able to refer it to an independent Alternative Dispute Resolution (ADR) scheme.",
  },
] as const;

const ACCESSIBILITY_CONTACT_CARDS: readonly AccessibilityContactCardItem[] = [
  {
    id: "alternative-formats",
    icon: User,
    title: "Alternative formats",
    description:
      "Tell us if you need information or contact in a different format, or extra support \u2014 we\u2019ll do our best to accommodate.",
  },
  {
    id: "human-not-a-form",
    icon: Phone,
    title: "A human, not a form",
    description:
      "Prefer to talk to a person? Phone us during support hours \u2014 you don\u2019t have to use the online form to reach us.",
  },
  {
    id: "if-something-fails",
    icon: Info,
    title: "If something fails",
    description:
      "If the form, chat or sign-in won\u2019t work, phone or post is always available \u2014 we won\u2019t leave you without a way through.",
  },
] as const;

const CONTACT_TOPICS: readonly string[] = [
  "A general question (accounts, billing, how-to)",
  "A service fault (broadband or phone issue)",
  "A formal complaint",
  "Accessibility or extra support",
] as const;

const CONTACT_FAQ_ITEMS: readonly ContactFaqItem[] = [
  {
    id: "how-quickly-will-you-respond",
    question: "How quickly will you respond?",
    answer:
      "We don\u2019t promise a specific response time on this page. We\u2019ll route your contact to the right team and give you a case reference so you can follow it. Any service-level commitments that apply to your plan are set out in your terms.",
  },
  {
    id: "is-this-an-emergency-service",
    question: "Is this an emergency service?",
    answer:
      "No. If someone is in danger or needs urgent medical, fire or police help, always call 999 (or 112). Our support teams cannot respond to emergencies.",
  },
  {
    id: "how-do-i-make-a-complaint",
    question: "How do I make a complaint?",
    answer:
      "Choose \u201cA formal complaint\u201d in the message form above, or let us know by phone or post that you want to raise a formal complaint. We log it separately with its own reference and track it to resolution.",
  },
  {
    id: "what-if-i-cant-use-the-online-form",
    question: "What if I can\u2019t use the online form?",
    answer:
      "You can phone us on +44 (0)20 7164 6399 during support hours or write to us by post. We also offer Relay UK and alternative formats via our Accessibility & Inclusion route.",
  },
  {
    id: "what-information-should-i-include",
    question: "What information should I include?",
    answer:
      "Include your name, preferred email or contact route, your account or order number if you have one, and a summary of what\u2019s happening \u2014 never include passwords or payment card details.",
  },
  {
    id: "does-contacting-you-change-my-service",
    question: "Does contacting you change my service?",
    answer:
      "No. Asking a question, reporting a fault or raising a complaint will not alter your plan or rights, and we will confirm any account changes with you directly.",
  },
] as const;

const CONTACT_RELATED_PAGES: readonly ContactRelatedPageItem[] = [
  { title: "Send a message", href: "#send-a-message" },
  { title: "Help & Troubleshooting", href: "/help-broadband-troubleshooting" },
  { title: "Emergency Calling Guidance", href: "/emergency-calling-guidance" },
  { title: "Track Order", href: "/track-your-order" },
  { title: "Accessibility", href: "/accessibility-support" },
  { title: "Check Availability", href: "/check-availability" },
] as const;

export default function ContactUsSections() {
  const [formState, setFormState] = useState<ContactFormState>({
    topic: "",
    name: "",
    email: "",
    phone: "",
    accountNumber: "",
    message: "",
    agreedToContact: false,
  });

  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "how-quickly-will-you-respond",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleSubmitMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formState.topic ||
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      setSubmittedNotice(
        "Please choose a topic and fill in your name, email and message before sending.",
      );
      return;
    }

    if (!formState.agreedToContact) {
      setSubmittedNotice(
        "Please tick the box to confirm we may contact you about this enquiry.",
      );
      return;
    }

    setSubmittedNotice(
      "Your message has been recorded locally in this preview. In the live service, a case reference is issued and our team replies by email.",
    );
  };

  return (
    <>
      <nav
        aria-label="Contact us sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#urgent-vs-normal"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Urgent vs normal
            </Link>
            <Link
              href="#ways-to-contact-us"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Ways to contact
            </Link>
            <Link
              href="#send-a-message"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Send a message
            </Link>
            <Link
              href="#complaints"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Complaints
            </Link>
            <Link
              href="#accessibility"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Accessibility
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
        id="urgent-vs-normal"
        aria-label="How urgent is it?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 bg-[#FEF3F0] border border-[#F3C0B5] border-l-4 border-l-[#F3C0B5] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FCE3DE] text-[#B93829] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7F1D1D] leading-snug">
                In an emergency, call 999 &mdash; this isn&apos;t an emergency
                line
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7F1D1D]/85 leading-relaxed">
                If someone is in danger or needs urgent medical, fire or police
                help, call <strong className="font-bold">999</strong> (or 112).
                Our support can&apos;t respond to emergencies. If your phone
                needs power and broadband and there&apos;s a power cut, use a
                charged mobile. For a service fault that isn&apos;t an
                emergency, use the urgent fault route below.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                URGENT VS NORMAL
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How urgent is it?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Choosing the right route helps us help you faster &mdash;
              honestly, without promising a time we can&apos;t keep.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {URGENCY_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-4 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-1.5 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="ways-to-contact-us"
        aria-label="Verified ways to reach us"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WAYS TO CONTACT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Verified ways to reach us
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use whichever suits you. Support hours apply to phone and chat;
              you can report a fault or send a message online any time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_CONTACT_CARDS.map((card) => {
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

                    {card.highlight && (
                      <p className="text-sm sm:text-base font-extrabold text-[#0E2F52] mb-2">
                        {card.highlight}
                      </p>
                    )}

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-[11px] text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed">
            We&apos;ll always confirm which team is handling your contact and
            give you a reference. We don&apos;t guarantee a specific response
            time on this page.
          </p>
        </div>
      </section>

      <section
        id="send-a-message"
        aria-label="Send us a message"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SEND A MESSAGE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Send us a message
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Tell us what you need and we&apos;ll route it to the right team
              with a case reference. For a life-threatening emergency, call 999
              &mdash; not this form.
            </p>
          </div>

          <form
            onSubmit={handleSubmitMessage}
            className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What&apos;s it about?
              </label>
              <select
                id="contact-topic"
                value={formState.topic}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, topic: e.target.value }))
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
              >
                <option value="">Choose a topic...</option>
                {CONTACT_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Phone{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-account"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Account / order number{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="contact-account"
                  type="text"
                  value={formState.accountNumber}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      accountNumber: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                How can we help?
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Tell us what's happening, and anything we should know (don't include passwords or card details)."
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200/80 px-4 py-3.5 flex items-start gap-3">
              <input
                id="contact-consent"
                type="checkbox"
                checked={formState.agreedToContact}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    agreedToContact: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#0A3A66] focus:ring-[#0A3A66] cursor-pointer"
              />
              <label
                htmlFor="contact-consent"
                className="text-xs leading-relaxed cursor-pointer"
              >
                <span className="font-bold text-[#0E2F52] block">
                  I agree to be contacted about this enquiry
                </span>
                <span className="text-gray-500">
                  We&apos;ll use your details to respond and handle your
                  contact, in line with our Privacy Notice. This box is not
                  pre-ticked.
                </span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer group"
              >
                <span>Send message</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </button>

              <span className="text-[11px] text-gray-500">
                You&apos;ll get a case reference. We&apos;ll reply by email.
              </span>
            </div>

            {submittedNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#EEF4FA] border border-[#0A3A66]/20 px-4 py-3 text-xs font-medium text-[#0E2F52]"
              >
                {submittedNotice}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="complaints"
        aria-label="Making a formal complaint"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                COMPLAINTS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Making a formal complaint
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A complaint is handled separately from an ordinary question, and
              it&apos;s tracked to resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPLAINT_CARDS.map((card) => {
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

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Your rights are protected
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Raising a complaint doesn&apos;t affect your service or your
                other rights. We&apos;ll point you to the full complaints
                process and the relevant ADR scheme &mdash; we won&apos;t stand
                in the way of independent escalation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="accessibility"
        aria-label="Accessible ways to reach us"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ACCESSIBILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Accessible ways to reach us
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If a form, chat or sign-in isn&apos;t workable for you,
              there&apos;s always another way through.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCESSIBILITY_CONTACT_CARDS.map((card) => {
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
        aria-label="Contacting us, answered"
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
              Contacting us, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Know what you need?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Pick the route that fits &mdash; a question, a fault or a
                    complaint. We&apos;ll get it to the right team with a
                    reference.
                  </p>

                  <Link
                    href="#send-a-message"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Send a message</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/contact/1.png"
                  alt="Zoiko customer support representative assisting customers across connected digital channels"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {CONTACT_FAQ_ITEMS.map((item) => {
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
                          <span className="text-xs font-bold leading-none">
                            &times;
                          </span>
                        ) : (
                          <span className="text-sm font-bold leading-none">
                            +
                          </span>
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
            {CONTACT_RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>

                <span
                  aria-hidden="true"
                  className="text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Reach the right team"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-4 pb-20 px-4 sm:px-6 lg:px-8"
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
                  WE&apos;RE HERE TO HELP
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Reach the right team
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Send a message, call us during support hours, or write to us
                &mdash; and we&apos;ll route you to the right team with a case
                reference. For a life-threatening emergency, always call 999,
                not us.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#send-a-message"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Send a message</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#ways-to-contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Ways to contact us</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Not an emergency service &mdash; call 999 for emergencies. We
                don&apos;t promise a response time here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
