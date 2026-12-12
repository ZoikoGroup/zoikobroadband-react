import Image from "next/image";
import Link from "next/link";

const HERO_STEPS = [
  {
    icon: "/Images/equipment-returns/icons/hero-step-what.svg",
    title: "What is it?",
    description: "Network, provided or yours",
  },
  {
    icon: "/Images/equipment-returns/icons/hero-step-essential.svg",
    title: "Is it essential?",
    description: "Care, telecare, the line",
  },
  {
    icon: "/Images/equipment-returns/icons/hero-step-decide.svg",
    title: "Then decide",
    description: "Keep, return or recycle",
  },
] as const;

export default function EquipmentReturnsHero() {
  return (
    <section
      aria-labelledby="equipment-returns-hero-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/equipment-returns/hero-equipment-returns.webp"
        alt="Home broadband router and networking equipment on a wooden table"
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
            "radial-gradient(circle at 80% -10%, rgba(240, 180, 41, 0.1) 0%, rgba(240, 180, 41, 0) 60%), linear-gradient(239deg, rgba(43, 66, 87, 0.55) 8%, rgba(10, 36, 64, 0.97) 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[47px] -right-[150px] h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08]"
      />

      <div className="relative z-10 mx-auto grid min-h-[699px] max-w-[1200px] grid-cols-1 items-center gap-[52px] px-6 py-[60px] lg:grid-cols-[577.5px_1fr]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Wi-Fi &amp; Equipment
          </p>

          <h1
            id="equipment-returns-hero-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-[40px] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px] sm:leading-[59.8px]"
          >
            Equipment &amp; Returns
          </h1>

          <p className="mt-4 max-w-[577.5px] text-[18px] leading-[28.8px] text-[#C8D7E6]">
            Understand your Zoiko equipment and what to do with it &mdash; keep it, troubleshoot it,
            replace it, return it, or recycle it. Don&rsquo;t return or remove network equipment
            like the ONT, or anything a care alarm depends on. A return is authorised and arranged
            with you &mdash; nothing is charged or dispatched from this page.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#your-equipment"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>What equipment do I have?</span>
              <Image
                src="/Images/equipment-returns/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#ask-about-a-return"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Ask about a return
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[577.5px] items-start gap-2.5 text-[16px] leading-[25.6px] text-[#EAF1F9]">
            <Image
              src="/Images/equipment-returns/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[4px] shrink-0"
            />
            <span>
              We won&rsquo;t ask you to return network equipment or charge you without your contract
              saying so. Return labels, addresses and any fees are confirmed when you&rsquo;re
              signed in.
            </span>
          </p>
        </div>

        <aside
          aria-label="Before you do anything"
          className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md"
        >
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            Before you do anything
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Know what you&rsquo;re holding.
          </p>

          <div className="mt-[18px] flex flex-col gap-[10px]">
            {HERO_STEPS.map((step, index) => (
              <div key={step.title}>
                <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.12] bg-[#082543]/40 px-[15px] py-[13px]">
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#F0B429]">
                    <Image src={step.icon} alt="" width={18} height={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-white">
                      {step.title}
                    </p>
                    <p className="text-[12.5px] leading-[20px] text-[#C8D7E6]">{step.description}</p>
                  </div>
                </div>
                {index < HERO_STEPS.length - 1 ? (
                  <div className="mt-[10px] flex justify-center" aria-hidden="true">
                    <Image
                      src="/Images/equipment-returns/icons/step-arrow-down.svg"
                      alt=""
                      width={16}
                      height={26}
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/equipment-returns/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              Some equipment stays put &mdash; don&rsquo;t unplug or remove anything a care device
              relies on, or the ONT.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}
