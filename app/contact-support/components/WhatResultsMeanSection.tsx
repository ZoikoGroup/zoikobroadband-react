import Image from "next/image";

const RESULT_MEANINGS = [
  {
    icon: "/Images/contact-support/icons/result-available.svg",
    tileBg: "bg-[#E8F6EE]",
    title: "Available",
    description:
      "We can offer broadband at your premises — full fibre or part fibre, shown as an estimate. You’ll still confirm the plan, speed and price before you order.",
  },
  {
    icon: "/Images/contact-support/icons/result-checks.svg",
    tileBg: "bg-[#FBEFC9]",
    title: "Subject to checks",
    description:
      "It looks possible but needs an extra check before we can confirm — we won’t show a “yes” we can’t stand behind.",
  },
  {
    icon: "/Images/contact-support/icons/result-planned.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Planned",
    description:
      "A build may be planned for your area. It isn’t available yet — you can register interest and we’ll be honest about timing (we won’t promise a date).",
  },
  {
    icon: "/Images/contact-support/icons/result-not-available.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Not available from Zoiko",
    description:
      "We can’t offer broadband here right now. That doesn’t mean there’s no broadband — other providers or technologies may still serve your address.",
  },
  {
    icon: "/Images/contact-support/icons/result-error.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Couldn’t check",
    description:
      "A temporary problem means we couldn’t check — that’s different from “not available”. Try again shortly or get help.",
  },
  {
    icon: "/Images/contact-support/icons/result-cannot-install.svg",
    tileBg: "bg-[#FBE0D8]",
    title: "Can’t be installed",
    description:
      "Occasionally a property can’t be connected for a technical reason. We’ll explain why and what, if anything, could change it.",
  },
] as const;

export default function WhatResultsMeanSection() {
  return (
    <section
      id="what-results-mean"
      aria-labelledby="what-results-mean-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            What results mean
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="what-results-mean-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Reading your result honestly
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            We show the real state for your premises &mdash; and never dress up an uncertain one as
            a yes, or an outage as a no.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {RESULT_MEANINGS.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <span
                className={`mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] ${item.tileBg}`}
              >
                <Image src={item.icon} alt="" width={22} height={22} aria-hidden="true" />
              </span>
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
