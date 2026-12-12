"use client";

import { useState } from "react";
import Link from "next/link";

type SafetyChoice = "no-none" | "yes-or-unsure";

export default function SafetyFirstSection() {
  const [choice, setChoice] = useState<SafetyChoice | null>(null);

  return (
    <section
      id="safety-first"
      aria-labelledby="safety-first-heading"
      className="scroll-mt-36 bg-white pt-[52px] pb-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Safety first
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="safety-first-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Before you change anything
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            Some fixes involve restarting or unplugging equipment. If someone relies on the line,
            that isn&rsquo;t safe to do blindly.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[720px]">
          <p
            id="safety-question-label"
            className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[25.6px] text-[#0E2F52]"
          >
            Does anyone rely on the phone line for care or safety (care alarm, telecare), or is
            this about power?
          </p>

          <div
            role="radiogroup"
            aria-labelledby="safety-question-label"
            className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <button
              type="button"
              role="radio"
              aria-checked={choice === "no-none"}
              onClick={() => setChoice("no-none")}
              className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border-[1.5px] px-[18px] py-[15px] text-left transition-colors ${
                choice === "no-none"
                  ? "border-[#0A3A66] bg-[#EEF5FC]"
                  : "border-[#CBD9E8] bg-white hover:border-[#0A3A66]/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
                  choice === "no-none"
                    ? "border-[#0A3A66] bg-[#0A3A66]"
                    : "border-[#CBD9E8] bg-white"
                }`}
              >
                {choice === "no-none" && (
                  <span className="h-2 w-2 rounded-full bg-white" />
                )}
              </span>

              <span className="min-w-0">
                <span className="block [font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                  No — none of these
                </span>
                <span className="block text-[12.5px] leading-[25.6px] text-[#667085]">
                  No care alarm/telecare, and I have a backup for 999
                </span>
              </span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={choice === "yes-or-unsure"}
              onClick={() => setChoice("yes-or-unsure")}
              className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border-[1.5px] px-[18px] py-[15px] text-left transition-colors ${
                choice === "yes-or-unsure"
                  ? "border-[#0A3A66] bg-[#EEF5FC]"
                  : "border-[#CBD9E8] bg-white hover:border-[#0A3A66]/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 ${
                  choice === "yes-or-unsure"
                    ? "border-[#0A3A66] bg-[#0A3A66]"
                    : "border-[#CBD9E8] bg-white"
                }`}
              >
                {choice === "yes-or-unsure" && (
                  <span className="h-2 w-2 rounded-full bg-white" />
                )}
              </span>

              <span className="min-w-0">
                <span className="block [font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                  Yes, or I&rsquo;m not sure
                </span>
                <span className="block text-[12.5px] leading-[25.6px] text-[#667085]">
                  Care alarm, telecare, medical alert or a critical line
                </span>
              </span>
            </button>
          </div>

          {choice === "yes-or-unsure" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 rounded-[12px] border border-[#F5D3CA] bg-[#FDF5F3] px-4 py-3 text-[13.5px] leading-[21.6px] text-[#7C2D12]"
            >
              Do not unplug, power-cycle or reset equipment supporting care alarms, telecare,
              medical alerts or critical lines. Use{" "}
              <Link href="/contact-us" className="font-bold underline underline-offset-4">
                contact support
              </Link>{" "}
              or read{" "}
              <Link
                href="/emergency-calling-guidance"
                className="font-bold underline underline-offset-4"
              >
                emergency calling guidance
              </Link>{" "}
              — and in an emergency, call 999.
            </div>
          )}

          {choice === "no-none" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 rounded-[12px] border border-[#CBD9E8] bg-[#F5F8FC] px-4 py-3 text-[13.5px] leading-[21.6px] text-[#475467]"
            >
              No care or safety dependency selected. You can review the Wi-Fi and router answers
              below,{" "}
              <Link
                href="/change-wi-fi-channel"
                className="font-semibold text-[#0A3A66] underline underline-offset-4"
              >
                improve your Wi-Fi
              </Link>
              , or check{" "}
              <Link
                href="/phone-router-setup"
                className="font-semibold text-[#0A3A66] underline underline-offset-4"
              >
                phone &amp; router setup
              </Link>
              .
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
