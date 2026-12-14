import Image from "next/image";

export default function EmergencyCallsSection() {
  return (
    <section
      id="emergency-calls"
      aria-labelledby="emergency-calls-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#CBD9E8] bg-[#F1F7FD] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#E3EEF9]">
            <Image
              src="/Images/keep-your-number/icons/emergency-warning.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2
              id="emergency-calls-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]"
            >
              Emergency calls (999 / 112) after a transfer
            </h2>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              On a digital line, the address registered for emergency services must be correct, and
              calls need power and working broadband &mdash; so they may not be possible during an
              outage. Keep an alternative such as a charged mobile, and make sure your registered
              location is up to date. If anyone at the premises relies on the phone line, tell us
              so we can plan around it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
