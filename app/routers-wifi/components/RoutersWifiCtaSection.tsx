import Image from "next/image";
import Link from "next/link";

export default function RoutersWifiCtaSection() {
  return (
    <section aria-labelledby="routers-wifi-cta-heading" className="bg-white py-[72px]">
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
              Better Wi-Fi
            </p>

            <h2
              id="routers-wifi-cta-heading"
              className="mx-auto mt-[14px] max-w-[479px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-white sm:text-[38px] sm:leading-[43.7px]"
            >
              Get your Wi-Fi working better
            </h2>

            <p className="mx-auto mt-3 text-[15px] leading-[25.6px] text-[#C8D7E6] sm:text-[16px]">
              Start with the safety check, work out whether it&rsquo;s Wi-Fi or the service, and
              follow the general guidance or your model&rsquo;s official guide. If you rely on your
              line for care, use the assisted path — and for emergencies, call 999.
            </p>

            <div className="mt-[26px] flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#safety-first"
                className="inline-flex items-center justify-center gap-[9px] rounded-[10px] border-[1.5px] border-transparent bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
              >
                <span>Get started</span>
                <Image
                  src="/Images/routers-wifi/icons/arrow-right-navy.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:bg-white/10"
              >
                Contact support
              </Link>
            </div>

            <p className="mx-auto mt-[14px] max-w-[426px] text-[12.5px] leading-[20px] text-[#C8D7E6]">
              General guidance plus your model&rsquo;s official guide — no default logins, no
              reset recipe, and no remote changes here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
