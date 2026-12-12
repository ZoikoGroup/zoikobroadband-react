import Image from "next/image";

const RECYCLING_OPTIONS = [
  {
    icon: "/Images/equipment-returns/icons/recycle-weee.svg",
    title: "WEEE recycling",
    description:
      "Electricals can be recycled at local recycling points and many retailers under WEEE rules — not in general waste.",
  },
  {
    icon: "/Images/equipment-returns/icons/recycle-wipe.svg",
    title: "Wipe your data first",
    description:
      "If a device stored any settings or data, clear it before recycling. For a router, that means your Wi-Fi settings and passwords.",
  },
  {
    icon: "/Images/equipment-returns/icons/recycle-ask.svg",
    title: "Ask if unsure",
    description:
      "Not sure whether to return or recycle something? Ask us — we’ll confirm so nothing that should come back is thrown away.",
  },
] as const;

export default function RecyclingSection() {
  return (
    <section
      id="recycling"
      aria-labelledby="recycling-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Recycling
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="recycling-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Recycle electricals responsibly
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Old or your own equipment shouldn&rsquo;t go in the bin. A few responsible options.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {RECYCLING_OPTIONS.map((item) => (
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
