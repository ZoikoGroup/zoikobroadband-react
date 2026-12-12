import Image from "next/image";
import Link from "next/link";

const ORDER_STAGES = [
  {
    step: "1",
    title: "Order accepted",
    description: "Your setup is being arranged",
  },
  {
    step: "2",
    title: "Installation",
    description: "Self-setup, engineer or assisted",
  },
  {
    step: "3",
    title: "Provisioning",
    description: "The service is set up on the network",
  },
  {
    step: "4",
    title: "Activation",
    description: "Verified with an ordinary call",
  },
] as const;

export default function InstallationSetupHero() {
  return (
    <section
      aria-labelledby="installation-setup-hero-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/installation-setup/hero-installation-setup.webp"
        alt="Broadband router and home internet equipment ready for installation and set-up"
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
        className="pointer-events-none absolute -bottom-[140px] -right-[150px] h-[523px] w-[523px] rounded-full border-[1.5px] border-white/[0.08]"
      />

      <div className="relative z-10 mx-auto grid min-h-[701px] max-w-[1200px] grid-cols-1 items-center gap-[52px] px-6 py-[60px] lg:grid-cols-[577.5px_1fr]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Switching &amp; Moving
          </p>

          <h1
            id="installation-setup-hero-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-[40px] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px] sm:leading-[59.8px]"
          >
            Installation &amp; Set-up
          </h1>

          <p className="mt-4 max-w-[568px] text-[18px] leading-[28.8px] text-[#C8D7E6]">
            Set up your broadband and digital voice safely. Identify your scenario &mdash; full
            fibre with a new ONT, full fibre using existing equipment, part fibre (SOGEA),
            self-install, or digital voice &mdash; then follow the steps. A guide doesn&rsquo;t
            confirm an appointment, activation or installed capability, and if you rely on your line
            for care, get help first.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#prepare"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <span>Find my setup steps</span>
              <Image
                src="/Images/installation-setup/icons/arrow-right-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#get-help"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Get installation help
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[577.5px] items-start gap-[9px] text-[13.5px] leading-[21.6px] text-[#A9BED4]">
            <Image
              src="/Images/installation-setup/icons/hero-info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[3px] shrink-0"
            />
            <span>
              If you rely on your line for a care alarm or emergencies, read the safety panel first
              and get an assisted review before setting anything up.
            </span>
          </p>
        </div>

        <aside
          aria-label="From order to a working phone"
          className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md"
        >
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            From order to a working phone
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Each stage is confirmed &mdash; not assumed.
          </p>

          <div className="mt-[18px] flex flex-col gap-[10px]">
            {ORDER_STAGES.map((stage, index) => (
              <div key={stage.step}>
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
                {index < ORDER_STAGES.length - 1 ? (
                  <div className="mt-[10px] overflow-hidden" aria-hidden="true">
                    <Image
                      src="/Images/installation-setup/icons/step-arrow-down.svg"
                      alt=""
                      width={469}
                      height={26}
                      className="h-[26px] w-[469px] max-w-full object-contain object-left"
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/installation-setup/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              A dial tone isn&rsquo;t proof everything works, ticking a box doesn&rsquo;t confirm
              live activation, and a guide doesn&rsquo;t book or activate anything.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}
