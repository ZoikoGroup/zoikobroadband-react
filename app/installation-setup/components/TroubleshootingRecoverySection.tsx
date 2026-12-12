import Image from "next/image";
import Link from "next/link";

export default function TroubleshootingRecoverySection() {
  return (
    <section
      id="verify"
      aria-labelledby="installation-troubleshooting-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            If something&rsquo;s wrong
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="installation-troubleshooting-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Troubleshooting &amp; recovery
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            No dial tone, one-way audio or calls not reaching you? Use the safe, step-by-step
            guide. If a visit was missed or kit arrived damaged, we&rsquo;ll help recover it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          <Link
            href="/digital-lines-voip-help"
            className="group flex flex-col justify-between rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)] transition-colors hover:border-[#0A3A66]"
          >
            <div>
              <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
                <Image
                  src="/Images/installation-setup/icons/trouble-audio.svg"
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                />
              </span>
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                No dial tone / audio issues
              </h3>
              <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
                Use the step-by-step guide &mdash; it screens for safety first and never suggests a
                999 test call.
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-2 [font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-bold leading-[21.6px] text-[#1C4C7C]">
              <span>Help &amp; Troubleshooting</span>
              <Image
                src="/Images/installation-setup/icons/arrow-right-blue.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>

          <article className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/installation-setup/icons/trouble-missed-visit.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </span>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              Missed visit or delay
            </h3>
            <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
              If an appointment was missed or setup is incomplete, don&rsquo;t cancel your existing
              service &mdash; contact support to reschedule or recover.
            </p>
          </article>

          <article className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/installation-setup/icons/trouble-damaged-kit.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </span>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              Damaged or missing kit
            </h3>
            <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
              If equipment is damaged or didn&rsquo;t arrive, tell us &mdash; don&rsquo;t improvise
              with other hardware or rewire anything.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
