import Image from "next/image";

const EQUIPMENT_TYPES = [
  {
    icon: "/Images/equipment-returns/icons/equip-network.svg",
    tileBg: "bg-[#FBE0D8]",
    title: "Network equipment",
    description:
      "Things like an ONT (the fibre box). This stays at the property — don’t return, move or unplug it, and never touch exposed fibre.",
  },
  {
    icon: "/Images/equipment-returns/icons/equip-provided.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Provided to you",
    description:
      "Equipment like a router we supplied. You may need to return it if you leave — your contract says whether, and we confirm it.",
  },
  {
    icon: "/Images/equipment-returns/icons/equip-yours.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Yours to keep",
    description:
      "Equipment or accessories you bought are yours. There’s nothing to return — keep, reuse or recycle them as you like.",
  },
  {
    icon: "/Images/equipment-returns/icons/equip-unsure.svg",
    tileBg: "bg-[#EAF2FB]",
    title: "Not sure?",
    description:
      "Ask us before doing anything. We’ll confirm what it is and what applies — we won’t have you return something you shouldn’t.",
  },
] as const;

export default function YourEquipmentSection() {
  return (
    <section
      id="your-equipment"
      aria-labelledby="your-equipment-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Your equipment
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="your-equipment-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What kind of equipment is it?
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            What you do next depends on what it is. If you&rsquo;re not sure, ask us &mdash;
            don&rsquo;t guess, and don&rsquo;t remove anything essential.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT_TYPES.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)]"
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
