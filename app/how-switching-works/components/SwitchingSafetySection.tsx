import Image from "next/image";

export default function SwitchingSafetySection() {
  return (
    <section
      id="safety"
      aria-labelledby="switching-safety-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F3C0B5] bg-[#FEF3F0] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#FBE0D8]">
            <Image
              src="/Images/how-switching-works/icons/safety-warning.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2
              id="switching-safety-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#8A2318]"
            >
              Switching with a care alarm, telecare or digital voice
            </h2>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#8A3B31]">
              If anyone relies on the phone line for care or emergencies, plan your switch so cover
              stays in place, and tell both providers. A digital phone may not work in a power cut
              &mdash; keep a charged mobile, and for emergencies call 999.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
