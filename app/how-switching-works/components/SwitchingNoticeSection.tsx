import Image from "next/image";
import Link from "next/link";

export default function SwitchingNoticeSection() {
  return (
    <section aria-label="Important notice about this page" className="bg-white pt-9">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F0B429] border-l-[5px] bg-white px-[22px] py-5 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)] sm:flex-row">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#FBEFC9]">
            <Image
              src="/Images/how-switching-works/icons/notice-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#0E2F52]">
              General information &mdash; not a switch request
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#475467]">
              This page explains how switching works so you can decide. It doesn&rsquo;t place an
              order, contact your current provider, transfer a number or book an engineer, and it
              isn&rsquo;t a record of consent. When you&rsquo;re ready, you start a switch with your
              chosen new provider &mdash; see{" "}
              <Link
                href="/switch-to-zoiko"
                className="font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]"
              >
                Switch to Zoiko
              </Link>
              . Details and any charges depend on your providers and contracts; we don&rsquo;t state
              figures here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
