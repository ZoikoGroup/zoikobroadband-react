import Image from "next/image";

const WHY_ZOIKO_CARDS = [
  {
    icon: "/Images/home-bundles/icons/why-confirmed-per-site.svg",
    title: "Confirmed per site",
    description:
      "Availability and prices (incl VAT) checked for your address.",
  },
  {
    icon: "/Images/home-bundles/icons/why-only-what-suits.svg",
    title: "Only what suits you",
    description:
      "Phone, mobile and TV are shown and priced separately — take only what you want.",
  },
  {
    icon: "/Images/home-bundles/icons/why-safety-first.svg",
    title: "Safety-first",
    description:
      "If you add a phone, telecare and emergency-call safety are covered before anything changes.",
  },
  {
    icon: "/Images/home-bundles/icons/why-no-hidden-claims.svg",
    title: "No hidden claims",
    description:
      "No price or saving shown until you check your address — and no saving implied unless it genuinely applies.",
  },
] as const;

export default function HomeWhyZoikoSection() {
  return (
    <section
      id="why-zoiko"
      aria-labelledby="home-why-zoiko-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Why Zoiko
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="home-why-zoiko-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Honest, business-first
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            No overclaims — just broadband and services that suit your home, confirmed at your
            address.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {WHY_ZOIKO_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#EAF2FB]">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mb-2 [font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                {card.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-[#475467]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
