"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  FileText,
  Info,
  List,
  Mail,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Plus,
  Settings,
  Volume2,
  X,
} from "lucide-react";

interface SymptomItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
  readonly guidance: string;
}

interface AssistedSupportItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly linkLabel?: string;
  readonly href?: string;
}

interface VoipFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface VoipRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const SYMPTOM_ITEMS: readonly SymptomItem[] = [
  {
    id: "no-dial-tone",
    icon: PhoneCall,
    title: "No dial tone",
    subtitle: "The phone seems dead or silent",
    guidance:
      "First confirm whether you rely on this line for a care alarm, telecare or medical alert \u2014 if so, do not disconnect or restart anything until checked. Otherwise, verify power and broadband lights before checking the handset connection to the router or adapter.",
  },
  {
    id: "cant-call-out",
    icon: PhoneOutgoing,
    title: "Can't call out",
    subtitle: "Outgoing calls fail",
    guidance:
      "Test with an ordinary, non-emergency number rather than 999. Check whether broadband is online and confirm the full dialling code is entered.",
  },
  {
    id: "incoming-call-issues",
    icon: PhoneIncoming,
    title: "Incoming call issues",
    subtitle: "Calls don't reach you",
    guidance:
      "Check whether Do Not Disturb or call divert is active on your handset or account, and have someone call your number from a mobile to verify.",
  },
  {
    id: "poor-audio",
    icon: Volume2,
    title: "Poor audio",
    subtitle: "Crackle, drop-outs or one-way sound",
    guidance:
      "Check handset cords, battery level on cordless phones, and whether heavy downloads or local network congestion are affecting voice quality.",
  },
  {
    id: "a-feature-isnt-working",
    icon: Settings,
    title: "A feature isn't working",
    subtitle: "Voicemail, divert, caller ID...",
    guidance:
      "Review your calling feature settings in your account or handset menu, and report a fault below if a confirmed feature is not behaving as expected.",
  },
  {
    id: "number-recent-switch",
    icon: List,
    title: "Number / recent switch",
    subtitle: "Stopped after switching or porting",
    guidance:
      "Number ports and line migrations can take time to complete across networks. Check your order or switch status before changing equipment.",
  },
] as const;

const MAIN_SYMPTOM_OPTIONS: readonly string[] = [
  "No dial tone",
  "Can't call out",
  "Incoming call issues",
  "Poor audio",
  "A feature isn't working",
  "Number / recent switch",
] as const;

const ASSISTED_SUPPORT_ITEMS: readonly AssistedSupportItem[] = [
  {
    id: "contact-without-your-phone",
    icon: Mail,
    title: "Contact without your phone",
    description:
      "Use email, the online help centre or a mobile \u2014 a verified non-phone channel where available, so you\u2019re not stuck on a broken line.",
  },
  {
    id: "priority-and-accessibility",
    icon: Info,
    title: "Priority & accessibility",
    description:
      "If you depend on your line for care, tell us \u2014 we can prioritise and arrange accessible support. Don\u2019t disconnect a care alarm to troubleshoot.",
  },
  {
    id: "report-and-track-a-fault",
    icon: FileText,
    title: "Report & track a fault",
    description:
      "Send the key details and we\u2019ll follow up. A support case is only closed by our team \u2014 not by a self-reported \u201cit works now\u201d.",
    linkLabel: "Report a fault",
    href: "#report-a-fault",
  },
] as const;

const VOIP_FAQ_ITEMS: readonly VoipFaqItem[] = [
  {
    id: "why-has-my-digital-phone-stopped-working",
    question: "Why has my digital phone stopped working?",
    answer:
      "Digital voice generally depends on broadband and power. Check whether those are working, then follow the guidance supplied for your equipment. If you rely on the line for alarms or emergencies, get assisted help before disconnecting anything.",
  },
  {
    id: "will-my-phone-work-during-a-power-cut",
    question: "Will my phone work during a power cut?",
    answer:
      "Digital voice relies on mains power and a working broadband connection, so it may not work during a power cut \u2014 including for 999 or 112. Always keep a working backup such as a charged mobile.",
  },
  {
    id: "can-i-call-999-to-test-my-phone",
    question: "Can I call 999 to test my phone?",
    answer:
      "No. Never call 999 or 112 to test your phone line. Always verify outgoing calls using an ordinary, non-emergency number.",
  },
  {
    id: "can-i-restart-my-router-if-i-have-a-telecare-alarm",
    question: "Can I restart my router if I have a telecare alarm?",
    answer:
      "No \u2014 if you rely on your line for a care alarm, telecare or medical alert, do not disconnect or restart anything until your provider and device specialist confirm it is safe. Use assisted support instead.",
  },
  {
    id: "my-number-stopped-working-after-switching",
    question: "My number stopped working after switching.",
    answer:
      "Check your confirmed order or number-port status first, and report a fault below if calls are not routing properly so our team can investigate.",
  },
  {
    id: "no-incident-is-reported-is-my-service-fine",
    question: "No incident is reported \u2014 is my service fine?",
    answer:
      "Not necessarily. Local equipment, internal wiring or line-specific faults may not appear as a wider network incident. Use the safe checks or report a fault if your service isn\u2019t working.",
  },
  {
    id: "will-troubleshooting-close-my-support-case",
    question: "Will troubleshooting close my support case?",
    answer:
      "No. Self-help guidance here does not confirm a fix or close a support case \u2014 a support case is only closed by our team.",
  },
] as const;

const VOIP_RELATED_PAGES: readonly VoipRelatedPageItem[] = [
  { title: "Get Support", href: "/contact-us" },
  { title: "Emergency Calling Guide", href: "/emergency-calling-guidance" },
  { title: "Keep Your Number", href: "/keep-your-phone-number" },
  { title: "Business VoIP", href: "/business-voip" },
  { title: "Service Status", href: "/check-service-status" },
  { title: "Complaints & ADR", href: "/complaints-resolution" },
] as const;

export default function DigitalLinesVoipHelpSections() {
  const [selectedSymptomId, setSelectedSymptomId] = useState<string | null>(
    null,
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [mainSymptom, setMainSymptom] = useState("");
  const [whatHappens, setWhatHappens] = useState("");
  const [consent, setConsent] = useState(false);
  const [faultStatus, setFaultStatus] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "why-has-my-digital-phone-stopped-working",
  );

  const selectedSymptom = SYMPTOM_ITEMS.find(
    (item) => item.id === selectedSymptomId,
  );

  const handleSelectSymptom = (item: SymptomItem) => {
    setSelectedSymptomId((prev) => (prev === item.id ? null : item.id));
    setMainSymptom(item.title);
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleFaultSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!mainSymptom) {
      setFaultStatus(
        "Please choose the main symptom before submitting your fault report.",
      );
      return;
    }

    if (!consent) {
      setFaultStatus(
        "Please tick the confirmation box to agree to be contacted about this fault.",
      );
      return;
    }

    setFaultStatus(
      `Fault report prepared for "${mainSymptom}"${postcode.trim() ? ` (${postcode.trim().toUpperCase()})` : ""}. We'll send a reference and follow up by email.`,
    );
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Digital lines VoIP help sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-14 lg:gap-20 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#safety-first"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety first
            </Link>
            <Link
              href="#start-troubleshooting"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Start troubleshooting
            </Link>
            <Link
              href="#report-a-fault"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Report a fault
            </Link>
            <Link
              href="#get-help"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Get help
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
        id="safety-first"
        aria-label="In an emergency, don't troubleshoot — get help now"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                In an emergency, don&apos;t troubleshoot &mdash; get help now
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                If there&apos;s immediate danger, call{" "}
                <strong className="font-bold text-[#7C2D12]">999</strong> or{" "}
                <strong className="font-bold text-[#7C2D12]">112</strong> using
                a working phone (such as a charged mobile). If you can&apos;t,
                and it&apos;s safe, seek help from someone nearby. Never call
                emergency numbers to test your line. If you rely on your phone
                line for a{" "}
                <strong className="font-bold text-[#7C2D12]">
                  care alarm, telecare or medical alert
                </strong>
                , don&apos;t disconnect or restart anything until your provider
                and device specialist confirm it&apos;s safe &mdash; use{" "}
                <Link
                  href="#get-help"
                  className="underline font-bold text-[#7C2D12]"
                >
                  assisted support
                </Link>{" "}
                instead.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="start-troubleshooting"
        aria-label="Let's find the problem, safely"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                START TROUBLESHOOTING
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Let&apos;s find the problem, safely
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Choose where this is happening and what you&apos;re seeing.
              We&apos;ll screen for safety first, then show one safe step at a
              time &mdash; you can stop any time, and a skipped step never
              counts as passed.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
              What&apos;s happening?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SYMPTOM_ITEMS.map((item) => {
                const IconComponent = item.icon;
                const isSelected = selectedSymptomId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSymptom(item)}
                    className={`rounded-2xl px-4 py-4 flex items-center gap-3.5 text-left transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#EEF5FC] border-[#0A3A66] shadow-xs"
                        : "bg-white border-gray-200/90 hover:border-gray-300 shadow-2xs"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0">
                      <IconComponent className="w-4 h-4 stroke-[2]" />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-extrabold text-xs sm:text-[13px] text-[#0E2F52] leading-snug">
                        {item.title}
                      </span>
                      <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                        {item.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedSymptom && (
              <div className="mt-4 bg-white border border-[#DCE8F5] border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 flex items-start justify-between gap-4 shadow-2xs">
                <div className="space-y-1">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                    Safe check &mdash; {selectedSymptom.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {selectedSymptom.guidance}
                  </p>
                </div>

                <Link
                  href="#report-a-fault"
                  className="text-xs font-bold text-[#0A3A66] hover:underline whitespace-nowrap shrink-0"
                >
                  Report this fault
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="report-a-fault"
        aria-label="Still not working? Report it"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                REPORT A FAULT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Still not working? Report it
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If the safe checks didn&apos;t resolve it, send us the key
              details. Share only what&apos;s needed &mdash; never post call
              logs, passwords or account numbers publicly. Reporting a fault
              doesn&apos;t close a case on its own.
            </p>
          </div>

          <form
            onSubmit={handleFaultSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fault-name-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="fault-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="fault-email-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="fault-email-input"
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
                  htmlFor="fault-postcode-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Postcode
                </label>
                <input
                  id="fault-postcode-input"
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="fault-symptom-select"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Main symptom
                </label>
                <select
                  id="fault-symptom-select"
                  value={mainSymptom}
                  onChange={(e) => setMainSymptom(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                >
                  <option value="">Choose...</option>
                  {MAIN_SYMPTOM_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="fault-what-happens-textarea"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What happens?{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <textarea
                id="fault-what-happens-textarea"
                rows={3}
                value={whatHappens}
                onChange={(e) => setWhatHappens(e.target.value)}
                placeholder="e.g. no dial tone since this morning; broadband is working; no power cut..."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <button
              type="button"
              aria-pressed={consent}
              onClick={() => setConsent((prev) => !prev)}
              className="w-full rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 text-left cursor-pointer hover:border-gray-300 transition-colors"
            >
              <span
                aria-hidden="true"
                className={`w-4 h-4 rounded-sm mt-0.5 shrink-0 flex items-center justify-center border ${
                  consent
                    ? "border-[#073763] bg-[#073763] text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {consent && <Check className="w-3 h-3 stroke-[3]" />}
              </span>

              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  I agree to be contacted about this fault
                </strong>{" "}
                We&apos;ll use your details to respond, in line with our Privacy
                Notice. This box is not pre-ticked.
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Report this fault</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                We&apos;ll send a reference and follow up by email.
              </span>
            </div>

            {faultStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {faultStatus}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="get-help"
        aria-label="Assisted & accessible support"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                GET HELP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Assisted &amp; accessible support
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If your phone isn&apos;t working, use another way to reach us
              &mdash; don&apos;t rely on the affected line. These routes
              don&apos;t need a working phone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ASSISTED_SUPPORT_ITEMS.map((item) => {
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

                  {item.linkLabel && item.href && (
                    <div className="pt-4">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:text-[#0E2F52] group"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Digital phone problems, answered"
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
              Digital phone problems, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Can&apos;t get it working?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Use the safe checks above, then report a fault or get
                    assisted help. If you rely on your line for alarms or
                    emergencies, get help before changing anything.
                  </p>

                  <Link
                    href="#start-troubleshooting"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start troubleshooting</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/11.png"
                  alt="Digital voice desk phone, mobile handset, headset and cloud communication workspace"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {VOIP_FAQ_ITEMS.map((item) => {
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
            {VOIP_RELATED_PAGES.map((page) => (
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
        aria-label="Troubleshoot safely, or get help"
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
                  NEED A HAND?
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Troubleshoot safely, or
                <br />
                get help
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Start with your symptom for safe, one-step-at-a-time checks
                &mdash; or reach us another way if your phone isn&apos;t
                working. In an emergency, always use a working phone to call 999
                or 112; never to test.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#start-troubleshooting"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start troubleshooting</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#get-help"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Get help</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Self-help guidance only &mdash; it doesn&apos;t confirm a fix or
                close a support case.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
