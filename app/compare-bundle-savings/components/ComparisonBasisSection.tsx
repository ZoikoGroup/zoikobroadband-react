import Image from "next/image";

const BASIS_ITEMS = [
  {
    icon: "/Images/compare-bundle-savings/icons/basis-same-premises.svg",
    title: "Same premises & scope",
    description:
      "The same address and the same services on both sides of the comparison.",
  },
  {
    icon: "/Images/compare-bundle-savings/icons/basis-same-vat.svg",
    title: "Same VAT & charges",
    description:
      "Same VAT basis and any mandatory charges, so the totals are comparable.",
  },
  {
    icon: "/Images/compare-bundle-savings/icons/basis-same-term.svg",
    title: "Same term & period",
    description:
      "Same contract term, promotional periods and calculation horizon.",
  },
  {
    icon: "/Images/compare-bundle-savings/icons/basis-or-explain.svg",
    title: "Or we explain",
    description:
      "If an equivalent reference isn’t available, we show the products and a plain reason.",
  },
] as const;

export default function ComparisonBasisSection() {
  return (
    <section
      id="the-basis"
      aria-labelledby="the-basis-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            The basis
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="the-basis-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What goes into the comparison
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            So any difference is explainable — never a decorative discount.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {BASIS_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#EAF2FB]">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mb-2 [font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-[#475467]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
