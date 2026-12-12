"use client";

import { useState } from "react";
import Link from "next/link";

type SafetyChoice = "none" | "critical" | null;

const PREP_CHECKLIST = [
  "Confirm your broadband order status and installation method in your account.",
  "Identify your router/adapter or ONT before plugging anything in.",
  "Connect your phone to the supplied voice port rather than the old wall socket.",
  "Never rewire or factory reset equipment — use the guide supplied for your kit.",
] as const;

export default function PrepareSafelySection() {
  const [choice, setChoice] = useState<SafetyChoice>(null);

  return (
    <section
      id="prepare"
      aria-labelledby="installation-prepare-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Prepare
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="installation-prepare-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Get ready, safely
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            First a quick safety check &mdash; then your preparation checklist. If anything critical
            relies on the line, we&rsquo;ll hold the steps and route you to help.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[820px]">
          <div className="rounded-[22px] border border-[#CBD9E8] bg-white p-[26px] shadow-[0_10px_30px_0_rgba(12,42,74,0.08)]">
            <fieldset>
              <legend className="[font-family:var(--font-jakarta),sans-serif] text-[19px] font-bold leading-[30.4px] text-[#0E2F52]">
                Does anyone rely on this line for care or safety?
              </legend>
              <p className="mt-1.5 text-[14px] leading-[22.4px] text-[#667085]">
                For example a care alarm, telecare, medical alert, lift line or a payment device.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border-[1.5px] px-[18px] py-[15px] transition-colors ${
                    choice === "none"
                      ? "border-[#0A3A66] bg-[#F4F9FF]"
                      : "border-[#CBD9E8] bg-white hover:border-[#93A8BF]"
                  }`}
                >
                  <input
                    type="radio"
                    name="installation-line-safety"
                    checked={choice === "none"}
                    onChange={() => setChoice("none")}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2 ${
                      choice === "none" ? "border-[#0A3A66] bg-[#0A3A66]" : "border-[#CBD9E8]"
                    }`}
                  >
                    {choice === "none" ? (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    ) : null}
                  </span>
                  <span className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                    No &mdash; none of these
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border-[1.5px] px-[18px] py-[15px] transition-colors ${
                    choice === "critical"
                      ? "border-[#8A2318] bg-[#FEF3F0]"
                      : "border-[#CBD9E8] bg-white hover:border-[#93A8BF]"
                  }`}
                >
                  <input
                    type="radio"
                    name="installation-line-safety"
                    checked={choice === "critical"}
                    onChange={() => setChoice("critical")}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2 ${
                      choice === "critical" ? "border-[#8A2318] bg-[#8A2318]" : "border-[#CBD9E8]"
                    }`}
                  >
                    {choice === "critical" ? (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    ) : null}
                  </span>
                  <span className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                    Yes, or I&rsquo;m not sure
                  </span>
                </label>
              </div>
            </fieldset>

            {choice === "none" ? (
              <div className="mt-4 rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] p-5">
                <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold text-[#0E2F52]">
                  Your preparation checklist
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14px] leading-[22px] text-[#475467]">
                  {PREP_CHECKLIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-[12.5px] leading-[19px] text-[#667085]">
                  Self-check only &mdash; a guide doesn&rsquo;t confirm an appointment, activation
                  or installed capability.
                </p>
              </div>
            ) : null}

            {choice === "critical" ? (
              <div className="mt-4 rounded-[14px] border border-[#F3C0B5] bg-[#FEF3F0] p-5">
                <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold text-[#8A2318]">
                  Hold self-setup &mdash; get an assisted review first
                </h3>
                <p className="mt-1.5 text-[14px] leading-[22px] text-[#8A3B31]">
                  Do not unplug, rewire or set up equipment where a care alarm, telecare, medical
                  alert, lift or payment device depends on the line. Speak to both your device
                  supplier and our support team first.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="#get-help"
                    className="rounded-[10px] bg-[#0E2F52] px-4 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-bold text-white transition-colors hover:bg-[#0A3A66]"
                  >
                    See assisted support options
                  </Link>
                  <Link
                    href="/emergency-calling-guidance"
                    className="rounded-[10px] border border-[#F3C0B5] bg-white px-4 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-bold text-[#8A2318] transition-colors hover:bg-[#FBE0D8]"
                  >
                    Emergency Calling Guide
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
