import Image from "next/image";

const VERIFY_STEPS = [
  {
    number: "1",
    title: "Check activation status",
    description:
      "Use your confirmed order or account for the real status — pending, active or needs attention.",
  },
  {
    number: "2",
    title: "Make an ordinary call",
    description: "Call a normal, non-emergency number. Never call 999 to test.",
  },
  {
    number: "3",
    title: "Check incoming & number",
    description: "Have someone call you to confirm incoming calls and your number.",
  },
  {
    number: "4",
    title: "Check essential devices",
    description:
      "A dial tone doesn’t prove a care or alarm device works — have the supplier check.",
  },
] as const;

export default function VerifyPhoneSection() {
  return (
    <section
      id="verify"
      aria-labelledby="verify-phone-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Verify
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="verify-phone-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Test your phone &mdash; the right way
          </h2>

          <p className="mt-[14px] text-[17px] leading-[27.2px] text-[#667085]">
            Once it&rsquo;s set up, verify safely. A dial tone alone isn&rsquo;t proof, and a tick
            box isn&rsquo;t confirmation.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {VERIFY_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col items-center px-3 text-center"
            >
              {index < VERIFY_STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc(50%+36px)] top-[26px] hidden h-[2px] w-[calc(100%-72px)] bg-[#CBD9E8] lg:block"
                />
              ) : null}

              <span
                className="relative z-10 grid h-[54px] w-[54px] place-items-center rounded-[27px] [font-family:var(--font-jakarta),sans-serif] text-[20px] font-extrabold leading-[32px] text-white"
                style={{
                  background: "linear-gradient(135deg, #0A3A66 0%, #0C4A85 100%)",
                  boxShadow: "0 0 0 5px rgba(240, 180, 41, 0.16)",
                }}
              >
                {step.number}
              </span>

              <h3 className="mt-4 [font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold leading-[17.83px] text-[#0E2F52]">
                {step.title}
              </h3>
              <p className="mt-[5px] max-w-[198px] text-[13px] leading-[20.8px] text-[#475467]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-7 flex max-w-[858px] flex-col items-start gap-4 rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#EAF2FB]">
            <Image
              src="/Images/digital-phone-setup/icons/verify-handover-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              Handover: confirmed vs self-checked
            </h3>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              Checks you tick here are your own report. Live activation is confirmed by our systems,
              not by a tick &mdash; your account or order shows the authoritative status.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
