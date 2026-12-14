import Image from "next/image";
import Link from "next/link";

export default function HowSwitchingWorksCtaSection() {
  return (
    <section aria-labelledby="how-switching-cta-heading" className="bg-white py-[72px]">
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
            Understand, then decide
          </p>

          <h2
            id="how-switching-cta-heading"
            className="relative z-10 mt-[14px] max-w-[420px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-white sm:text-[38px] sm:leading-[43.7px]"
          >
            Know how switching works
          </h2>

          <p className="relative z-10 mt-3 max-w-[560px] text-[16px] leading-[25.6px] text-[#C8D7E6]">
            One Touch Switch lets your new provider lead the switch, so you don&rsquo;t cancel your
            old one and you keep your number where eligible. When you&rsquo;re ready, start a switch
            with your chosen provider &mdash; an early date is a guide, not a promise, and nothing
            here starts anything.
          </p>

          <div className="relative z-10 mt-[26px] flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/switch-to-zoiko"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Switch to Zoiko</span>
              <Image
                src="/Images/how-switching-works/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#step-by-step"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              How it works
            </Link>
          </div>

          <p className="relative z-10 mt-[14px] max-w-[440px] pb-2 text-[12.5px] leading-[20px] text-[#C8D7E6]">
            General information only &mdash; no order, no provider contacted, no number ported, no
            engineer booked. For emergencies, call 999.
          </p>
        </div>
      </div>
    </section>
  );
}
