import Image from "next/image";
import Link from "next/link";

const HOME_BUNDLE_CARDS = [
  {
    title: "Broadband & Digital Phone",
    description:
      "Home broadband with a digital landline — keep your number with a porting check, with the safety points covered.",
    icon: "/Images/home-bundles/icons/bundle-digital-phone.svg",
    tags: ["Broadband", "Phone"],
    cta: "Explore",
    href: "/home-digital-phone",
    featured: true,
  },
  {
    title: "Broadband & Mobile",
    description:
      "Home broadband brought together with a mobile line — coverage confirmed, not assumed, priced separately.",
    icon: "/Images/home-bundles/icons/bundle-mobile.svg",
    tags: ["Broadband", "Mobile"],
    cta: "Explore",
    href: "/broadband-mobile",
    featured: false,
  },
  {
    title: "Broadband, Mobile & TV",
    description:
      "The full home setup — broadband, mobile and TV, each shown and priced separately, with no channel or partner assumed.",
    icon: "/Images/home-bundles/icons/bundle-mobile-tv.svg",
    tags: ["Broadband", "Mobile", "TV"],
    cta: "Explore",
    href: "/broadband-mobile",
    featured: false,
  },
  {
    title: "Connected Home Bundle",
    description:
      "Broadband with whole-home Wi-Fi coverage and optional connected devices — sized to your home, no flawless-Wi-Fi promise.",
    icon: "/Images/home-bundles/icons/bundle-connected-home.svg",
    tags: ["Wi-Fi", "Devices"],
    cta: "Explore",
    href: "/connected-home-bundle",
    featured: false,
  },
  {
    title: "Compare Home Bundles",
    description:
      "Line up two or three bundles side by side, with honest cost differences — never a “saving” we can’t stand behind.",
    icon: "/Images/home-bundles/icons/bundle-compare.svg",
    tags: ["Compare"],
    cta: "Compare",
    href: "/compare-home-bundles",
    featured: false,
  },
  {
    title: "Build Your Bundle",
    description:
      "Pick your own services and continue to a savings estimate or a tailored quote — no purchase, no price shown here.",
    icon: "/Images/home-bundles/icons/bundle-build.svg",
    tags: ["Build"],
    cta: "Start",
    href: "/choose-your-services",
    featured: false,
  },
] as const;

export default function HomeExploreBundlesSection() {
  return (
    <section
      id="explore-bundles"
      aria-labelledby="home-explore-bundles-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Explore bundles
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="home-explore-bundles-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Choose a home bundle
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            Each brings broadband together with what suits your home. Explore any of them —
            availability and prices (incl VAT) are confirmed at your address.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HOME_BUNDLE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group flex flex-col gap-3 rounded-[18px] border-[1.5px] p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)] transition-colors ${
                card.featured
                  ? "border-[#0A3A66] bg-[#F6FAFF]"
                  : "border-[#CBD9E8] bg-white hover:border-[#0A3A66]"
              }`}
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[#FBEFC9]">
                <Image
                  src={card.icon}
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                />
              </span>

              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
                {card.title}
              </h3>

              <p className="text-[13.5px] leading-[20.25px] text-[#475467]">
                {card.description}
              </p>

              <div className="flex flex-wrap gap-[7px]">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#EAF2FB] px-[9px] py-[4px] [font-family:var(--font-jakarta),sans-serif] text-[11px] font-bold leading-[17.6px] text-[#0A3A66]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="mt-auto inline-flex items-center gap-[7px] pt-1 [font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-bold leading-[21.6px] text-[#1C4C7C]">
                <span>{card.cta}</span>
                <Image
                  src="/Images/home-bundles/icons/arrow-right-blue.svg"
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
