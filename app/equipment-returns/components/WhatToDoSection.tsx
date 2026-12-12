import Image from "next/image";

const ACTIONS = [
  {
    icon: "/Images/equipment-returns/icons/action-keep.svg",
    title: "Keep & use it",
    description:
      "If it’s working and it’s staying with you, there’s nothing to do. Use the official guide for your model for settings.",
  },
  {
    icon: "/Images/equipment-returns/icons/action-troubleshoot.svg",
    title: "Troubleshoot it",
    description:
      "Having a problem? Try Wi-Fi & Router Support first — a gentle restart is fine, but never factory reset a critical line.",
  },
  {
    icon: "/Images/equipment-returns/icons/action-replace.svg",
    title: "Replace it",
    description:
      "If equipment is faulty, ask us — we’ll confirm what applies to your account. We don’t promise a free replacement here.",
  },
  {
    icon: "/Images/equipment-returns/icons/action-return.svg",
    title: "Return it",
    description:
      "If something needs returning, we authorise and arrange it with you — see how returns work below. A request isn’t a dispatch.",
  },
  {
    icon: "/Images/equipment-returns/icons/action-recycle.svg",
    title: "Recycle it",
    description:
      "For old or your own equipment, recycle it responsibly — don’t bin electricals. See recycling below.",
  },
  {
    icon: "/Images/equipment-returns/icons/action-essential.svg",
    title: "Leave essential kit alone",
    description:
      "Never remove or return the ONT, or anything a care alarm or telecare depends on. Ask us first — we’ll keep you safe.",
  },
] as const;

export default function WhatToDoSection() {
  return (
    <section
      id="what-to-do"
      aria-labelledby="what-to-do-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            What to do
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="what-to-do-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Keep, fix, replace, return or recycle
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            The right choice depends on what the equipment is and what&rsquo;s happening with it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {ACTIONS.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)]"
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
