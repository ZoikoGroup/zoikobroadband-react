import Image from "next/image";
import Link from "next/link";

const BUNDLE_CARDS = [
  {
    title: "Business Broadband & VoIP",
    description:
      "Connectivity and business phone together — sized to how your team calls, with number porting and safety handled.",
    icon: "/Images/business-bundles/icons/bundle-broadband-voip.svg",
    tags: ["Connectivity", "Voice"],
    cta: "Explore",
    href: "/broadband-broadband-voip",
    featured: true,
  },
  {
    title: "Connectivity & Mobile",
    description:
      "Business broadband brought together with staff mobile — coverage confirmed, not assumed, and priced per line.",
    icon: "/Images/business-bundles/icons/bundle-connectivity-mobile.svg",
    tags: ["Connectivity", "Mobile"],
    cta: "Explore",
    href: "/connectivity-mobile",
    featured: false,
  },
  {
    title: "Multi-site Bundle",
    description:
      "Connectivity and services across all your locations — each site reviewed separately, with a safety-first plan.",
    icon: "/Images/business-bundles/icons/bundle-multi-site.svg",
    tags: ["Multi-site", "Per site"],
    cta: "Explore",
    href: "/multi-site-bundle",
    featured: false,
  },
  {
    title: "Business Security Bundle",
    description:
      "Secure connectivity with protection options like firewall and VPN — honest about what each does, no guarantees.",
    icon: "/Images/business-bundles/icons/bundle-security.svg",
    tags: ["Security", "Connectivity"],
    cta: "Explore",
    href: "/business-security-bundle",
    featured: false,
  },
  {
    title: "Compare Business Bundles",
    description:
      "Line up two or three bundles side by side, with honest cost differences — never a “saving” we can’t stand behind.",
    icon: "/Images/business-bundles/icons/bundle-compare.svg",
    tags: ["Compare"],
    cta: "Compare",
    href: "/compare-business-bundles",
    featured: false,
  },
  {
    title: "Request a Tailored Quote",
    description:
      "Not sure which fits? Tell a specialist what you need and get a quote confirmed for your site — enquiry only.",
    icon: "/Images/business-bundles/icons/bundle-tailored-quote.svg",
    tags: ["Quote"],
    cta: "Request",
    href: "/tailored-bundle-quote",
    featured: false,
  },
] as const;

export default function ExploreBundlesSection() {
  return (
    <section
      id="explore-bundles"
      aria-labelledby="explore-bundles-heading"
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
            id="explore-bundles-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Choose a business bundle
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            Each brings connectivity together with the services your business needs. Explore any of
            them — availability and prices (ex VAT) are confirmed per site.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUNDLE_CARDS.map((card) => (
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
                  src="/Images/business-bundles/icons/arrow-right-blue.svg"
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
