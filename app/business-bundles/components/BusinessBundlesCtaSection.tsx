import Image from "next/image";
import Link from "next/link";

export default function BusinessBundlesCtaSection() {
  return (
    <section aria-labelledby="business-bundles-cta-heading" className="bg-white py-[72px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div
          className="relative overflow-hidden rounded-[26px] px-6 py-[52px] text-center text-white sm:px-12"
          style={{
            background:
              "radial-gradient(circle at 85% -20%, rgba(240, 180, 41, 0.12) 0%, rgba(240, 180, 41, 0) 60%), linear-gradient(120deg, #0B355F 0%, #0F3D6B 60%, #114A80 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[120px] -right-[90px] hidden h-[364px] w-[364px] rounded-full border-2 border-white/[0.07] md:block"
          />

          <div className="relative z-10 mx-auto max-w-[546px]">
            <p className="inline-flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
              <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
              Ready to plan?
            </p>

            <h2
              id="business-bundles-cta-heading"
              className="mx-auto mt-[14px] max-w-[479px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-white sm:text-[38px] sm:leading-[43.7px]"
            >
              Build a business bundle that fits
            </h2>

            <p className="mx-auto mt-3 text-[15px] leading-[25.6px] text-[#C8D7E6] sm:text-[16px]">
              Explore the bundles, check availability for your site, or ask a specialist for a
              tailored quote. Everything is confirmed per site, ex VAT — no single-bill or saving
              promises unless they genuinely apply, and nothing is ordered until you accept.
            </p>

            <div className="mt-[26px] flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#explore-bundles"
                className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Explore business bundles</span>
                <Image
                  src="/Images/business-bundles/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/tailored-bundle-quote"
                className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
              >
                Request a tailored quote
              </Link>
            </div>

            <p className="mx-auto mt-[14px] max-w-[426px] text-[12.5px] leading-[20px] text-[#C8D7E6]">
              A starting point — availability, design and prices are confirmed per site, and nothing
              is ordered here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
