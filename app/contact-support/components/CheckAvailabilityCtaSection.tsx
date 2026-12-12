import Image from "next/image";
import Link from "next/link";

export default function CheckAvailabilityCtaSection() {
  return (
    <section aria-labelledby="check-availability-cta-heading" className="bg-white py-[72px]">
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
            Service check
          </p>

          <h2
            id="check-availability-cta-heading"
            className="relative z-10 mt-[14px] max-w-[540px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-white sm:text-[38px] sm:leading-[43.7px]"
          >
            Check broadband at your address
          </h2>

          <p className="relative z-10 mt-3 max-w-[560px] text-[16px] leading-[25.6px] text-[#C8D7E6]">
            Enter your postcode and choose your exact premises for an honest result. A positive
            result still needs a plan, speed and price to be confirmed &mdash; and if we
            can&rsquo;t serve your address, we&rsquo;ll say so without pretending there&rsquo;s no
            broadband.
          </p>

          <div className="relative z-10 mt-[26px] flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#check-availability"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Check my address</span>
              <Image
                src="/Images/contact-support/icons/arrow-right-cta.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/get-help"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Get help
            </Link>
          </div>

          <p className="relative z-10 mt-[14px] max-w-[440px] pb-2 text-[12.5px] leading-[20px] text-[#C8D7E6]">
            Service check only &mdash; not an order, not a postcode-only promise, and no account is
            looked up.
          </p>
        </div>
      </div>
    </section>
  );
}
