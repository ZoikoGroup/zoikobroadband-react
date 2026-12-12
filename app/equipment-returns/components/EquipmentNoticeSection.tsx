import Image from "next/image";

export default function EquipmentNoticeSection() {
  return (
    <section aria-label="Important notice about equipment and returns" className="bg-white pt-9">
      <div className="mx-auto max-w-[1200px] px-6">
        <div
          className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F0B429] border-l-[5px] bg-white px-[22px] py-5 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)] sm:flex-row"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#FBEFC9]">
            <Image
              src="/Images/equipment-returns/icons/notice-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#0E2F52]">
              Not everything is yours to return &mdash; and nothing is charged here
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#475467]">
              Some equipment is network equipment that stays at the property; some is provided to
              you and may need returning when you leave; some is yours to keep. We&rsquo;ll never
              tell you to return network equipment, or charge you for equipment unless your contract
              says so. A return is authorised and arranged with you &mdash; this page doesn&rsquo;t
              generate a shipping label, an address, or take any payment, and we don&rsquo;t state
              fees here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
