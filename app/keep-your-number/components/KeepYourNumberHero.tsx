import Image from "next/image";
import Link from "next/link";

const TRANSFER_STAGES = [
  { step: "1", title: "Request", description: "You ask us to look into it" },
  { step: "2", title: "Validate & confirm date", description: "Checks with the old provider" },
  { step: "3", title: "Prepare & execute", description: "The transfer is carried out" },
  { step: "4", title: "Test & confirm", description: "We check it works" },
] as const;

export default function KeepYourNumberHero() {
  return (
    <section
      aria-labelledby="keep-your-number-hero-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/keep-your-number/hero-keep-your-number.webp"
        alt="Glowing globe with a Wi-Fi symbol and connected network points"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 36, 64, 0.8) 0%, rgba(10, 36, 64, 0.4) 55%, rgba(10, 36, 64, 0.15) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -right-[150px] h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08]"
      />

      <div className="relative z-10 mx-auto grid min-h-[707px] max-w-[1200px] grid-cols-1 items-center gap-[52px] px-6 py-[60px] lg:grid-cols-[577.5px_1fr]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Switching &amp; Moving
          </p>

          <h1
            id="keep-your-number-hero-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-[40px] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px] sm:leading-[59.8px]"
          >
            Keep Your Number
          </h1>

          <p className="mt-4 max-w-[577px] text-[18px] leading-[28.8px] text-[#C8D7E6]">
            Switching or moving? UK landline numbers (01/02 and some others) can often transfer
            &mdash; but it isn&rsquo;t automatic, it depends on your number, providers and account,
            and keeping a number when you move home isn&rsquo;t guaranteed. This explains how it
            works; it isn&rsquo;t a live number checker or a reservation. Never cancel your old
            service first, and plan it safely.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#check-my-path"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Check my transfer path</span>
              <Image
                src="/Images/keep-your-number/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Speak to our team
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[577.5px] items-start gap-[9px] text-[13.5px] leading-[21.6px] text-[#A9BED4]">
            <Image
              src="/Images/keep-your-number/icons/hero-info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[3px] shrink-0"
            />
            <span>
              Checking a transfer path is a non-binding inquiry. No number is transferred and no
              order is placed from this page.
            </span>
          </p>
        </div>

        <div>
          <aside
            aria-label="How a transfer works"
            className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md"
          >
            <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
              How a transfer works
            </h2>
            <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
              A number moves from your old provider to Zoiko.
            </p>

            <ol className="mt-[18px] flex flex-col gap-[10px]">
              {TRANSFER_STAGES.map((stage, index) => (
                <li key={stage.step}>
                  <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.12] bg-[#082543]/40 px-[15px] py-[13px]">
                    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#F0B429] text-[16px] font-bold leading-[25.6px] text-[#0E2F52]">
                      {stage.step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold leading-[22.4px] text-white">
                        {stage.title}
                      </p>
                      <p className="text-[12.5px] leading-[20px] text-[#ABC0D4]">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                  {index < TRANSFER_STAGES.length - 1 ? (
                    <div className="mt-[10px] pl-1" aria-hidden="true">
                      <Image
                        src="/Images/keep-your-number/icons/step-arrow-down.svg"
                        alt=""
                        width={16}
                        height={16}
                      />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </aside>

          <p className="mt-[14px] flex items-start gap-[7px] px-[26px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/keep-your-number/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              No transfer date is set until it&rsquo;s confirmed &mdash; we don&rsquo;t guess a
              date.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
