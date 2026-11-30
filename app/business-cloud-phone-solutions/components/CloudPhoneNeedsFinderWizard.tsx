"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

interface GoalOption {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
}

const MAIN_GOAL_OPTIONS: readonly GoalOption[] = [
  { id: "set-up-new-phones", title: "Set up new phones" },
  {
    id: "replace-legacy-lines",
    title: "Replace legacy lines",
    subtitle: "Analogue/ISDN being retired",
  },
  {
    id: "improve-call-handling",
    title: "Improve call handling",
    subtitle: "Routing, queues, mobile app",
  },
  { id: "connect-multiple-locations", title: "Connect multiple locations" },
  { id: "unsure", title: "Unsure" },
] as const;

const USER_COUNT_OPTIONS = [
  "1–5 users",
  "6–15 users",
  "16–50 users",
  "51+ users",
] as const;

const DEVICE_PREFERENCE_OPTIONS = [
  "Desk phones",
  "Computer softphone app",
  "Mobile app",
  "Mix of desk, computer and mobile",
  "Not sure yet — confirm in consultation",
] as const;

const CAPABILITY_INTEREST_OPTIONS = [
  "Call routing & opening-hours menus",
  "Voicemail & message notifications",
  "Ring groups, queues & reception handling",
  "Role-based admin & user permissions",
  "Approved CRM / calendar / tool links",
  "Call recording (subject to legal & compliance review)",
] as const;

const CONNECTIVITY_SETUP_OPTIONS = [
  "Business broadband / leased line in place",
  "Upgrading broadband or moving site",
  "Multiple offices or remote/hybrid staff",
  "Not sure about connection capacity yet",
] as const;

const SAFETY_DEPENDENCY_OPTIONS = [
  "Care alarm, telecare or lift/emergency line",
  "Card machine, alarm panel or fax line",
  "Critical out-of-hours / 999 continuity need",
  "None of these apply",
] as const;

const TOTAL_STEPS = 7;

interface NeedsFinderState {
  mainGoal: string;
  userCount: string;
  devicePreferences: string[];
  capabilities: string[];
  connectivitySetup: string;
  safetyDependencies: string[];
  companyName: string;
  contactName: string;
  email: string;
  notes: string;
  agreedToContact: boolean;
}

const INITIAL_NEEDS_STATE: NeedsFinderState = {
  mainGoal: "",
  userCount: "",
  devicePreferences: [],
  capabilities: [],
  connectivitySetup: "",
  safetyDependencies: [],
  companyName: "",
  contactName: "",
  email: "",
  notes: "",
  agreedToContact: false,
};

export default function CloudPhoneNeedsFinderWizard() {
  const [step, setStep] = useState<number>(1);
  const [state, setState] = useState<NeedsFinderState>(INITIAL_NEEDS_STATE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectSingle = (
    field:
      | "mainGoal"
      | "userCount"
      | "connectivitySetup"
      | "companyName"
      | "contactName"
      | "email"
      | "notes",
    value: string,
  ) => {
    setState((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const toggleMulti = (
    field: "devicePreferences" | "capabilities" | "safetyDependencies",
    value: string,
  ) => {
    setState((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      };
    });
    if (errorMessage) setErrorMessage(null);
  };

  const handleStartOver = () => {
    setState(INITIAL_NEEDS_STATE);
    setStep(1);
    setErrorMessage(null);
    setSubmittedRef(null);
  };

  const handleContinue = () => {
    setErrorMessage(null);

    if (step === 1 && !state.mainGoal) {
      setErrorMessage('Please choose your main goal or select "Unsure".');
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !state.companyName.trim() ||
      !state.contactName.trim() ||
      !state.email.trim()
    ) {
      setErrorMessage(
        "Please enter your company name, contact name, and email address.",
      );
      return;
    }

    if (!state.agreedToContact) {
      setErrorMessage(
        "Please confirm you agree to be contacted about this enquiry.",
      );
      return;
    }

    const prefix =
      state.companyName
        .replace(/[^a-zA-Z0-9]/g, "")
        .toUpperCase()
        .slice(0, 4) || "CPS";
    const ref = `ZKNF-${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
  };

  const progressWidth = `${(step / TOTAL_STEPS) * 100}%`;

  return (
    <section
      id="needs-finder"
      aria-label="Cloud phone needs finder"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              NEEDS FINDER
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Tell us how your team uses the phone
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            A short, no-obligation inquiry so a specialist can review what fits.
            It doesn&apos;t score you or promise a package &mdash; at the end
            your requirements are prepared for a specialist review. You can go
            back and edit any answer.
          </p>
        </div>

        {/* Wizard Card */}
        <div className="bg-white border border-gray-200/90 rounded-3xl shadow-xs overflow-hidden">
          {/* Top Progress Bar */}
          <div className="px-6 sm:px-8 py-4 border-b border-gray-100 flex items-center justify-between gap-6">
            <span className="text-xs font-bold text-[#0E2F52] shrink-0">
              Step {step} of {TOTAL_STEPS}
            </span>

            <div
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={TOTAL_STEPS}
              aria-label={`Step ${step} of ${TOTAL_STEPS}`}
              className="w-44 sm:w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-[#F59E0B] rounded-full transition-all duration-300"
                style={{ width: progressWidth }}
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="px-6 sm:px-8 py-7 sm:py-8">
            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#FFFDF7] border border-[#F59E0B]/70 rounded-2xl p-6 text-[#0E2F52] space-y-3"
              >
                <div className="text-base font-extrabold">
                  Requirements prepared for specialist review ({submittedRef})
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Nothing has been ordered, ported or activated. A specialist
                  will review your notes and follow up at{" "}
                  <span className="font-bold text-[#0E2F52]">
                    {state.email}
                  </span>
                  .
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Start another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* STEP 1 */}
                {step === 1 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        What&apos;s your main goal?
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Pick the closest. &ldquo;Unsure&rdquo; is fine.
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="What's your main goal?"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    >
                      {MAIN_GOAL_OPTIONS.map((option) => {
                        const isSelected = state.mainGoal === option.id;

                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => selectSingle("mainGoal", option.id)}
                            className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            <span
                              className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? "border-[#073763]"
                                  : "border-slate-300"
                              }`}
                            >
                              {isSelected && (
                                <span className="w-2.5 h-2.5 rounded-full bg-[#073763]" />
                              )}
                            </span>

                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                                {option.title}
                              </div>
                              {option.subtitle && (
                                <div className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-snug">
                                  {option.subtitle}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        Roughly how many people will use the cloud phone system?
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Helps our specialist understand seat and user scale.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {USER_COUNT_OPTIONS.map((option) => {
                        const isSelected = state.userCount === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => selectSingle("userCount", option)}
                            className={`w-full rounded-xl px-4 py-3.5 text-left text-xs sm:text-sm font-bold text-[#0E2F52] transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        How does your team prefer to take calls?
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Device and OS compatibility is checked during
                      consultation.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {DEVICE_PREFERENCE_OPTIONS.map((option) => {
                        const isChecked =
                          state.devicePreferences.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            role="checkbox"
                            aria-checked={isChecked}
                            onClick={() =>
                              toggleMulti("devicePreferences", option)
                            }
                            className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            <span
                              className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 ${
                                isChecked
                                  ? "bg-[#073763] border-[#073763] text-white"
                                  : "bg-white border-slate-300"
                              }`}
                            >
                              {isChecked && (
                                <Check className="w-3 h-3 stroke-[3]" />
                              )}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        Which capabilities do you want to discuss?
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Availability and eligibility are confirmed with a
                      specialist rather than bundled automatically.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {CAPABILITY_INTEREST_OPTIONS.map((option) => {
                        const isChecked = state.capabilities.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            role="checkbox"
                            aria-checked={isChecked}
                            onClick={() => toggleMulti("capabilities", option)}
                            className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            <span
                              className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 ${
                                isChecked
                                  ? "bg-[#073763] border-[#073763] text-white"
                                  : "bg-white border-slate-300"
                              }`}
                            >
                              {isChecked && (
                                <Check className="w-3 h-3 stroke-[3]" />
                              )}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 5 */}
                {step === 5 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        What describes your connectivity &amp; site setup?
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      Cloud phone calls run over your internet connection and
                      power setup.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {CONNECTIVITY_SETUP_OPTIONS.map((option) => {
                        const isSelected = state.connectivitySetup === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              selectSingle("connectivitySetup", option)
                            }
                            className={`w-full rounded-xl px-4 py-3.5 text-left text-xs sm:text-sm font-bold text-[#0E2F52] transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 6 */}
                {step === 6 && (
                  <div>
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        Are there any safety or critical line dependencies?
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-6">
                      We never move a line that something critical depends on
                      without a specialist safety check.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {SAFETY_DEPENDENCY_OPTIONS.map((option) => {
                        const isChecked =
                          state.safetyDependencies.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            role="checkbox"
                            aria-checked={isChecked}
                            onClick={() =>
                              toggleMulti("safetyDependencies", option)
                            }
                            className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                              isChecked
                                ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                                : "bg-white border border-gray-200/90 hover:border-gray-300"
                            }`}
                          >
                            <span
                              className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 ${
                                isChecked
                                  ? "bg-[#073763] border-[#073763] text-white"
                                  : "bg-white border-slate-300"
                              }`}
                            >
                              {isChecked && (
                                <Check className="w-3 h-3 stroke-[3]" />
                              )}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 7 */}
                {step === 7 && (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="border-[1.5px] border-[#F5B82E] rounded-xl px-4 py-2.5 mb-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52]">
                        Where should our specialist follow up?
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="nf-company"
                          className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                        >
                          Company name
                        </label>
                        <input
                          id="nf-company"
                          type="text"
                          value={state.companyName}
                          onChange={(e) =>
                            selectSingle("companyName", e.target.value)
                          }
                          className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-[#0E2F52] focus:outline-none focus:ring-2 focus:ring-[#073763]/20 focus:border-[#073763]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="nf-contact"
                          className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                        >
                          Contact name
                        </label>
                        <input
                          id="nf-contact"
                          type="text"
                          value={state.contactName}
                          onChange={(e) =>
                            selectSingle("contactName", e.target.value)
                          }
                          className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-[#0E2F52] focus:outline-none focus:ring-2 focus:ring-[#073763]/20 focus:border-[#073763]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="nf-email"
                          className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="nf-email"
                          type="email"
                          value={state.email}
                          onChange={(e) =>
                            selectSingle("email", e.target.value)
                          }
                          className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-[#0E2F52] focus:outline-none focus:ring-2 focus:ring-[#073763]/20 focus:border-[#073763]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="nf-notes"
                        className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                      >
                        Any context or questions for the specialist?{" "}
                        <span className="font-normal text-gray-400">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="nf-notes"
                        rows={3}
                        value={state.notes}
                        onChange={(e) => selectSingle("notes", e.target.value)}
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-[#0E2F52] focus:outline-none focus:ring-2 focus:ring-[#073763]/20 focus:border-[#073763]"
                      />
                    </div>

                    <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl px-4 py-3">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={state.agreedToContact}
                        onClick={() => {
                          setState((prev) => ({
                            ...prev,
                            agreedToContact: !prev.agreedToContact,
                          }));
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="w-full flex items-start gap-3 text-left cursor-pointer"
                      >
                        <span
                          className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                            state.agreedToContact
                              ? "bg-[#073763] border-[#073763] text-white"
                              : "bg-white border-slate-300"
                          }`}
                        >
                          {state.agreedToContact && (
                            <Check className="w-3 h-3 stroke-[3]" />
                          )}
                        </span>
                        <span className="text-xs leading-relaxed">
                          <span className="block font-bold text-[#0E2F52]">
                            I agree to be contacted about this inquiry
                          </span>
                          <span className="block text-gray-500 mt-0.5">
                            Used only to respond to your requirements in line
                            with our{" "}
                            <Link
                              href="/privacy-notice"
                              onClick={(e) => e.stopPropagation()}
                              className="underline underline-offset-2 hover:text-[#0E2F52]"
                            >
                              Privacy Notice
                            </Link>
                            . Never pre-ticked.
                          </span>
                        </span>
                      </button>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer group"
                      >
                        <span>Prepare for specialist review</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </form>
                )}

                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-4 text-xs sm:text-sm font-medium text-[#7F1D1D] bg-[#FDF2EF] border border-[#F3D1C8] rounded-xl px-4 py-2.5"
                  >
                    {errorMessage}
                  </p>
                )}
              </>
            )}
          </div>

          {/* Footer Navigation Controls */}
          {!submittedRef && (
            <div className="px-6 sm:px-8 py-4 border-t border-gray-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="text-xs sm:text-sm font-bold text-[#0E2F52] hover:text-[#073763] transition-colors cursor-pointer"
                >
                  Start over
                </button>

                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      setStep((prev) => prev - 1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 hover:text-[#0E2F52] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                )}
              </div>

              {step < TOTAL_STEPS && (
                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer group"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
