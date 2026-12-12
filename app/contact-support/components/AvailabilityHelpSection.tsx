import Image from "next/image";

const HELP_ITEMS = [
  {
    icon: "/Images/contact-support/icons/help-not-listed.svg",
    title: "Address not listed",
    description:
      "Check the postcode, or ask us to help find your premises — we won’t guess an address or claim a result without one.",
  },
  {
    icon: "/Images/contact-support/icons/help-talk.svg",
    title: "Talk to us",
    description:
      "Prefer to ask a person? Our UK-based team can help check what’s possible for your home or business.",
  },
  {
    icon: "/Images/contact-support/icons/help-planned.svg",
    title: "Planned areas",
    description:
      "If a build may be planned, register interest and we’ll let you know honestly — without promising a date.",
  },
] as const;

export default function AvailabilityHelpSection() {
  return (
    <section
      id="get-help"
      aria-labelledby="availability-help-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Get help
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="availability-help-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Address not found, or unsure?
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            If your address isn&rsquo;t listed or a result is unclear, we can help.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {HELP_ITEMS.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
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
