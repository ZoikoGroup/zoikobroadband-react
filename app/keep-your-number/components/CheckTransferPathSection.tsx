"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

type Option = { id: string; label: string; hint?: string };
type Question = { id: string; title: string; help: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "keep",
    title: "What are you hoping to keep?",
    help: "Pick the closest. Ranges and several numbers are handled differently.",
    options: [
      { id: "single", label: "A single number" },
      { id: "several", label: "Several numbers" },
      { id: "range", label: "A range or block (DDI)", hint: "Usually needs specialist review" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "type",
    title: "What kind of number is it?",
    help: "Different number types follow different transfer processes.",
    options: [
      { id: "geographic", label: "A landline number", hint: "Starting 01 or 02" },
      { id: "non-geographic", label: "A non-geographic number", hint: "For example 03 or 08" },
      { id: "mobile", label: "A mobile number", hint: "Starting 07" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "situation",
    title: "What’s happening with your service?",
    help: "Keeping a number when you move address isn’t guaranteed.",
    options: [
      { id: "switching", label: "Switching provider at the same address" },
      { id: "moving", label: "Moving to a new address" },
      { id: "both", label: "Moving and switching provider" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "status",
    title: "Is your current phone service still active?",
    help: "Keep it active until a transfer is confirmed — cancelling early can lose the number.",
    options: [
      { id: "active", label: "Yes, it’s active" },
      { id: "ending", label: "I’ve given notice or it’s ending soon" },
      { id: "cancelled", label: "It’s already been cancelled" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "authority",
    title: "Are you authorised on the account?",
    help: "A transfer must be requested by the account holder or someone authorised to act for them.",
    options: [
      { id: "holder", label: "Yes, I’m the account holder" },
      { id: "authorised", label: "I’m authorised to act for the account", hint: "For example, for a business" },
      { id: "no", label: "No, someone else holds the account" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "reliance",
    title: "Does anything rely on this line?",
    help: "So we can plan the transfer safely around it.",
    options: [
      { id: "care", label: "A care alarm, telecare or medical alert" },
      { id: "equipment", label: "Other equipment", hint: "For example an alarm, lift line or payment terminal" },
      { id: "none", label: "Nothing that I know of" },
      { id: "not-sure", label: "Not sure" },
    ],
  },
];

type Answers = Record<string, string>;

function getGuidance(answers: Answers): string[] {
  const notes: string[] = [];

  if (answers.status === "cancelled") {
    notes.push(
      "Your service has already been cancelled. Speak to our team as soon as you can — we can’t confirm from here whether the number can still be recovered.",
    );
  } else if (answers.status === "ending") {
    notes.push(
      "Your service is ending soon. Speak to our team before it ends and don’t let it lapse until a transfer is confirmed.",
    );
  } else {
    notes.push("Keep your current service active until we confirm the transfer plan.");
  }

  if (answers.keep === "range" || answers.keep === "several") {
    notes.push(
      "Several numbers or a range (DDI block) usually need specialist review, so our team will look at them together.",
    );
  }

  if (answers.type === "mobile") {
    notes.push("Mobile numbers follow a different process from landline numbers — our team can explain the options.");
  } else if (answers.type === "non-geographic") {
    notes.push("Non-geographic numbers (like 03 or 08) are reviewed individually before a transfer is planned.");
  }

  if (answers.situation === "moving" || answers.situation === "both") {
    notes.push(
      "Keeping a number when you move home isn’t guaranteed — it can depend on where the number is from and where you’re moving to.",
    );
  }

  if (answers.authority === "no") {
    notes.push("The account holder, or someone authorised by them, will need to make the request.");
  }

  if (answers.reliance === "care" || answers.reliance === "equipment") {
    notes.push(
      "Something relies on this line. Tell our team and the device supplier so the transfer can be planned to keep it working.",
    );
  }

  return notes;
}

export default function CheckTransferPathSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [error, setError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);

  const isComplete = step >= QUESTIONS.length;
  const question = QUESTIONS[step];
  const selected = question ? answers[question.id] : undefined;
  const totalSteps = QUESTIONS.length;
  const progress = Math.min(step + 1, totalSteps) / totalSteps;

  useEffect(() => {
    if (hasInteracted.current) headingRef.current?.focus();
  }, [step]);

  const goTo = (next: number) => {
    hasInteracted.current = true;
    setError(null);
    setStep(next);
  };

  const handleContinue = () => {
    if (!question) return;
    if (!selected) {
      setError("Please choose an option to continue.");
      return;
    }
    goTo(step + 1);
  };

  const handleStartOver = () => {
    setAnswers({});
    goTo(0);
  };

  return (
    <section
      id="check-my-path"
      aria-labelledby="check-my-path-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="check-my-path-heading"
          eyebrow="Check my transfer path"
          title="Answer a few questions about your number"
          description="A short, non-binding inquiry so we can plan the right transfer path. We don’t ask for your phone number here, nothing is transferred, and you can go back and edit any answer."
        />

        <div className="mx-auto mt-10 max-w-[820px] overflow-hidden rounded-[22px] border border-[#CBD9E8] bg-white shadow-[0_10px_30px_0_rgba(12,42,74,0.08)]">
          <div className="flex items-center justify-between gap-6 border-b border-[#E7EEF6] px-[26px] py-5">
            <p className="[font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-bold leading-[20px] text-[#0E2F52]">
              {isComplete ? "Your provisional path" : `Step ${step + 1} of ${totalSteps}`}
            </p>
            <div
              role="progressbar"
              aria-label="Progress"
              aria-valuemin={0}
              aria-valuemax={totalSteps}
              aria-valuenow={isComplete ? totalSteps : step + 1}
              className="h-[6px] w-full max-w-[340px] overflow-hidden rounded-full bg-[#EEF3F9]"
            >
              <div
                className="h-full rounded-full bg-[#F0B429] transition-[width] duration-300"
                style={{ width: `${(isComplete ? 1 : progress) * 100}%` }}
              />
            </div>
          </div>

          {isComplete ? (
            <div className="px-[26px] py-6" role="status">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="inline-block rounded-[6px] [font-family:var(--font-jakarta),sans-serif] text-[20px] font-bold leading-[28px] text-[#0E2F52] outline-none focus-visible:ring-2 focus-visible:ring-[#F0B429]/60"
              >
                Here&rsquo;s what we&rsquo;d look at next
              </h3>
              <p className="mt-1 text-[14px] leading-[22.4px] text-[#667085]">
                This is provisional guidance, subject to verification &mdash; not a confirmation
                that your number can move. Nothing has been sent or transferred.
              </p>

              <ul className="mt-5 space-y-3">
                {getGuidance(answers).map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 rounded-[12px] border border-[#CBD9E8] bg-[#F8FBFE] px-4 py-3 text-[14px] leading-[22.4px] text-[#475467]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[8px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#F0B429]"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 [font-family:var(--font-jakarta),sans-serif] text-[14px] font-bold text-[#0E2F52]">
                Your answers
              </h4>
              <dl className="mt-2 divide-y divide-[#E7EEF6] rounded-[12px] border border-[#CBD9E8]">
                {QUESTIONS.map((q, index) => {
                  const answer = q.options.find((o) => o.id === answers[q.id]);
                  return (
                    <div key={q.id} className="flex items-center justify-between gap-4 px-4 py-3">
                      <div className="min-w-0">
                        <dt className="text-[12.5px] leading-[20px] text-[#667085]">{q.title}</dt>
                        <dd className="text-[14px] font-semibold leading-[22px] text-[#0E2F52]">
                          {answer?.label ?? "—"}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => goTo(index)}
                        className="shrink-0 text-[13px] font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]"
                      >
                        Edit
                      </button>
                    </div>
                  );
                })}
              </dl>
            </div>
          ) : (
            <fieldset className="px-[26px] py-6">
              <legend className="sr-only">{question.title}</legend>
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="inline-block rounded-[6px] [font-family:var(--font-jakarta),sans-serif] text-[20px] font-bold leading-[28px] text-[#0E2F52] outline-none focus-visible:ring-2 focus-visible:ring-[#F0B429]/60"
              >
                {question.title}
              </h3>
              <p className="mt-1 text-[14px] leading-[22.4px] text-[#667085]">{question.help}</p>

              <div className="mt-5 space-y-3">
                {question.options.map((option) => {
                  const isSelected = selected === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-4 rounded-[12px] border-[1.5px] px-[18px] py-4 transition-colors ${
                        isSelected
                          ? "border-[#0A3A66] bg-[#F4F9FF]"
                          : "border-[#CBD9E8] bg-white hover:border-[#9DB6D0]"
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.id}
                        checked={isSelected}
                        onChange={() => {
                          setAnswers((prev) => ({ ...prev, [question.id]: option.id }));
                          setError(null);
                        }}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#F0B429]/60 ${
                          isSelected ? "border-[#0A3A66]" : "border-[#CBD9E8]"
                        }`}
                      >
                        {isSelected ? (
                          <span className="h-[10px] w-[10px] rounded-full bg-[#0A3A66]" />
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block [font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[22px] text-[#0E2F52]">
                          {option.label}
                        </span>
                        {option.hint ? (
                          <span className="block text-[12.5px] leading-[20px] text-[#667085]">
                            {option.hint}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  );
                })}
              </div>

              {error ? (
                <p role="alert" className="mt-4 text-[13.5px] font-semibold text-[#B42318]">
                  {error}
                </p>
              ) : null}
            </fieldset>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7EEF6] bg-[#F5F8FC] px-[26px] py-[18px]">
            <button
              type="button"
              onClick={handleStartOver}
              className="px-2 py-2 [font-family:var(--font-jakarta),sans-serif] text-[14.5px] font-semibold text-[#0A3A66] hover:underline"
            >
              Start over
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className="rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-5 py-[11px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:border-[#0A3A66]"
                >
                  Back
                </button>
              ) : null}

              {isComplete ? (
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#0A3A66] px-6 py-3 [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-[#0E4A80]"
                >
                  <span>Speak to our team</span>
                  <Image
                    src="/Images/keep-your-number/icons/arrow-right-white.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#0A3A66] px-6 py-3 [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-[#0E4A80]"
                >
                  <span>{step === totalSteps - 1 ? "See my path" : "Continue"}</span>
                  <Image
                    src="/Images/keep-your-number/icons/arrow-right-white.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
