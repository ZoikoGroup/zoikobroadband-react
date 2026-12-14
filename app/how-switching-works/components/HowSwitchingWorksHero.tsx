import Image from "next/image";
import Link from "next/link";

const SWITCH_STAGES = [
  {
    step: "1",
    title: "You ask your new provider",
    description: "They lead the switch",
  },
  {
    step: "2",
    title: "You get clear information",
    description: "And give informed consent",
  },
  {
    step: "3",
    title: "Switch & activation",
    description: "Confirmed, not assumed",
  },
] as const;

export default function HowSwitchingWorksHero() {
  return (
    <section
      aria-labelledby="how-switching-works-hero-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/how-switching-works/hero-how-switching-works.webp"
        alt="Broadband router with a glowing world map representing connected networks"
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
            "linear-gradient(90deg, rgba(10, 36, 64, 0.85) 0%, rgba(10, 36, 64, 0.45) 55%, rgba(10, 36, 64, 0.2) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -right-[150px] h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08]"
      />

      <div className="relative z-10 mx-auto grid min-h-[662px] max-w-[1200px] grid-cols-1 items-center gap-[52px] px-6 py-[60px] lg:grid-cols-[577.5px_1fr]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Switching &amp; Moving
          </p>

          <h1
            id="how-switching-works-hero-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-[40px] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px] sm:leading-[59.8px]"
          >
            How Switching Works
          </h1>

          <p className="mt-4 max-w-[577px] text-[18px] leading-[28.8px] text-[#C8D7E6]">
            Understand how broadband switching works in the UK &mdash; with One Touch Switch, your
            new provider leads it, so you don&rsquo;t cancel your old one. This page explains the
            process, the information and consent involved, what happens to your number, and how
            activation is confirmed. It explains the process &mdash; it doesn&rsquo;t start a switch
            or contact anyone.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#step-by-step"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>How it works, step by step</span>
              <Image
                src="/Images/how-switching-works/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#ready-to-switch"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Ready to switch?
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[577.5px] items-start gap-[9px] text-[15px] leading-[24px] text-[#E3ECF5]">
            <Image
              src="/Images/how-switching-works/icons/hero-info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-1 shrink-0"
            />
            <span>
              This is general information. Nothing here places an order, contacts your old provider,
              ports a number or books an engineer. For emergencies, call 999.
            </span>
          </p>
        </div>

        <aside
          aria-label="One Touch Switch overview"
          className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md"
        >
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            One Touch Switch
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Your new provider does the work.
          </p>

          <ol className="mt-[18px] flex flex-col gap-[10px]">
            {SWITCH_STAGES.map((stage, index) => (
              <li key={stage.step}>
                <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.12] bg-[#082543]/40 px-[15px] py-[13px]">
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#F0B429] text-[16px] font-bold leading-[25.6px] text-[#0E2F52]">
                    {stage.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold leading-[22.4px] text-white">{stage.title}</p>
                    <p className="text-[12.5px] leading-[20px] text-[#ABC0D4]">
                      {stage.description}
                    </p>
                  </div>
                </div>
                {index < SWITCH_STAGES.length - 1 ? (
                  <div className="mt-[10px] flex justify-center" aria-hidden="true">
                    <Image
                      src="/Images/how-switching-works/icons/step-arrow-down.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </div>
                ) : null}
              </li>
            ))}
          </ol>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/how-switching-works/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              An indicative date isn&rsquo;t a confirmed activation date &mdash; a confirmed date is
              agreed with you.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}
