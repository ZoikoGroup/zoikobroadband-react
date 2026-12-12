import Image from "next/image";

export default function SafetyFirstBannerSection() {
  return (
    <section
      id="safety-first"
      aria-labelledby="digital-phone-safety-heading"
      className="scroll-mt-36 bg-white pt-9"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F3C0B5] bg-[#FEF3F0] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#FBE0D8]">
            <Image
              src="/Images/digital-phone-setup/icons/safety-warning.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2
              id="digital-phone-safety-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#8A2318]"
            >
              Read this before you set anything up
            </h2>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#8A3B31]">
              Digital voice needs power and broadband, so it may not work in a power cut &mdash;
              including for 999. Keep a working backup such as a charged mobile, and never call 999
              to test. If anyone relies on the line for a{" "}
              <strong className="font-bold">
                care alarm, telecare, medical alert, lift or payment device
              </strong>
              , don&rsquo;t set up or disconnect anything until it&rsquo;s checked &mdash; get an{" "}
              <strong className="font-bold">assisted review</strong> first and tell both your
              provider and the device supplier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
