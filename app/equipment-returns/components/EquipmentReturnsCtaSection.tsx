import Image from "next/image";
import Link from "next/link";

export default function EquipmentReturnsCtaSection() {
  return (
    <section aria-labelledby="equipment-returns-cta-heading" className="bg-white py-[72px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-[26px] px-6 py-[52px] text-center text-white sm:px-12"
          style={{
            background:
              "radial-gradient(circle at 85% -20%, rgba(240, 180, 41, 0.12) 0%, rgba(240, 180, 41, 0) 60%), linear-gradient(120deg, #0B355F 0%, #0F3D6B 60%, #114A80 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[120px] -right-[90px] h-[364px] w-[364px] rounded-full border-2 border-white/[0.07]"
          />

          <p className="relative z-10 flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            We&rsquo;ll sort it with you
          </p>

          <h2
            id="equipment-returns-cta-heading"
            className="relative z-10 mt-[14px] max-w-[540px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-white sm:text-[38px] sm:leading-[43.7px]"
          >
            Keep, return or recycle &mdash; the right way
          </h2>

          <p className="relative z-10 mt-3 max-w-[560px] text-[16px] leading-[25.6px] text-[#C8D7E6]">
            Work out what your equipment is, then keep, troubleshoot, replace, return or recycle it.
            Don&rsquo;t remove network equipment or anything a care alarm depends on &mdash; ask
            us, and we&rsquo;ll confirm what applies. Nothing is charged or dispatched from this
            page.
          </p>

          <div className="relative z-10 mt-[26px] flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#ask-about-a-return"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Ask about a return</span>
              <Image
                src="/Images/equipment-returns/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#your-equipment"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              What equipment do I have?
            </Link>
          </div>

          <p className="relative z-10 mt-[14px] max-w-[440px] pb-2 text-[12.5px] leading-[20px] text-[#C8D7E6]">
            A request only &mdash; not a booked return, with no label, address or fee generated here.
            Don&rsquo;t remove essential equipment.
          </p>
        </div>
      </div>
    </section>
  );
}
