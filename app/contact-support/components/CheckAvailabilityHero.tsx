import Image from "next/image";
import Link from "next/link";

const RESULT_STATES = [
  {
    icon: "/Images/contact-support/icons/state-available-hero.svg",
    title: "Available",
    description: "We can offer broadband here",
  },
  {
    icon: "/Images/contact-support/icons/state-checks-hero.svg",
    title: "Subject to checks / planned",
    description: "Not confirmed yet",
  },
  {
    icon: "/Images/contact-support/icons/state-not-available-hero.svg",
    title: "Not from us / unknown",
    description: "We won’t deny other options",
  },
] as const;

export default function CheckAvailabilityHero() {
  return (
    <section
      aria-labelledby="check-availability-hero-heading"
      className="relative overflow-hidden bg-[#0A2440] text-white"
    >
      <Image
        src="/Images/contact-support/hero-check-availability.webp"
        alt="Home interior connected with high-speed Zoiko broadband"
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

      <div className="relative z-10 mx-auto grid min-h-[649px] max-w-[1200px] grid-cols-1 items-center gap-[52px] px-6 py-[60px] lg:grid-cols-[577.5px_1fr]">
        <div>
          <p className="flex items-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#F0B429]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Check Availability
          </p>

          <h1
            id="check-availability-hero-heading"
            className="mt-[18px] [font-family:var(--font-jakarta),sans-serif] text-[40px] font-extrabold leading-[1.15] tracking-[-0.01em] text-white sm:text-[52px] sm:leading-[59.8px]"
          >
            Check Broadband Availability
          </h1>

          <p className="mt-4 max-w-[577.5px] text-[18px] leading-[28.8px] text-[#C8D7E6]">
            See what broadband can be offered at your address. Enter your postcode and choose your
            exact premises for an honest result &mdash; we check your property, not just your
            postcode, and this is a service check, not an order.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center gap-[14px]">
            <Link
              href="#check-availability"
              className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
            >
              <Image
                src="/Images/contact-support/icons/search-navy.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>Check my address</span>
            </Link>

            <Link
              href="#what-results-mean"
              className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-white/50 px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              What results mean
            </Link>
          </div>

          <p className="mt-[14px] flex max-w-[577.5px] items-start gap-2.5 text-[16px] leading-[25.6px] text-[#EAF1F9]">
            <Image
              src="/Images/contact-support/icons/info-gold.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="mt-[4px] shrink-0"
            />
            <span>
              We don&rsquo;t claim coverage everywhere, and a result here isn&rsquo;t an order.
              Speeds and technologies are estimates, confirmed before you order.
            </span>
          </p>
        </div>

        <aside
          aria-label="What a result can be"
          className="rounded-[22px] border border-white/[0.14] bg-white/[0.06] p-[26px] backdrop-blur-md"
        >
          <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-white">
            What a result can be
          </h2>
          <p className="mt-1 text-[13px] leading-[20.8px] text-[#A9BED4]">
            Honest states, at property level.
          </p>

          <div className="mt-[18px] flex flex-col gap-[10px]">
            {RESULT_STATES.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.12] bg-[#082543]/40 px-[15px] py-[13px]"
              >
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#F0B429]">
                  <Image src={item.icon} alt="" width={18} height={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold leading-[22.4px] text-white">{item.title}</p>
                  <p className="text-[12.5px] leading-[20px] text-[#ABC0D4]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-[14px] flex items-start gap-[7px] text-[11.5px] leading-[18.4px] text-[#93A8BF]">
            <Image
              src="/Images/contact-support/icons/info-muted.svg"
              alt=""
              width={15}
              height={15}
              aria-hidden="true"
              className="mt-[2px] shrink-0"
            />
            <span>
              If we can&rsquo;t serve your address, that doesn&rsquo;t mean there&rsquo;s no
              broadband &mdash; other providers or technologies may.
            </span>
          </p>
        </aside>
      </div>
    </section>
  );
}
