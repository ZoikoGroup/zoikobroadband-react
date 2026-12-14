import Image from "next/image";
import Link from "next/link";

export default function ReadyToSwitchSection() {
  return (
    <section
      id="ready-to-switch"
      aria-labelledby="ready-to-switch-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#0A3A66] border-l-[5px] bg-white px-[22px] py-5 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)] sm:flex-row">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#EAF2FB]">
            <Image
              src="/Images/how-switching-works/icons/type-switch.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <h2
              id="ready-to-switch-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#0E2F52]"
            >
              Ready to switch to Zoiko?
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#475467]">
              When you&rsquo;ve weighed it up, you can start a switch with us &mdash; we&rsquo;ll
              check availability, arrange the One Touch Switch, and confirm what applies. Starting a
              switch there is a request; it isn&rsquo;t completed until it&rsquo;s confirmed and
              activated.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/switch-to-zoiko"
                className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[18px] py-[11px] [font-family:var(--font-jakarta),sans-serif] text-[14.5px] font-bold leading-[22px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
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
                href="/check-broadband-availability"
                className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-[18px] py-[11px] [font-family:var(--font-jakarta),sans-serif] text-[14.5px] font-bold leading-[22px] text-[#0E2F52] transition-colors hover:border-[#0A3A66]"
              >
                Check availability
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
