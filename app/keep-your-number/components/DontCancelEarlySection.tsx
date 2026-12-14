import Image from "next/image";

export default function DontCancelEarlySection() {
  return (
    <section
      id="dont-cancel-early"
      aria-labelledby="dont-cancel-early-heading"
      className="scroll-mt-36 bg-white pt-9"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F3DC9E] border-l-[5px] border-l-[#F3D27A] bg-[#FEF8EA] px-[22px] py-5 sm:flex-row">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#FBEFC9]">
            <Image
              src="/Images/keep-your-number/icons/notice-warning.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <h2
              id="dont-cancel-early-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#5C4100]"
            >
              Don&rsquo;t cancel your current phone service early
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#7A5A12]">
              Cancelling before a transfer is confirmed can lose your number for good. Keep your
              existing service active until we confirm the transfer plan &mdash; and check whether
              anything else (like a broadband bundle, calls package or linked services) depends on
              that line before you change anything.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
