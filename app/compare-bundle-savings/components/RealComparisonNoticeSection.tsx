import Image from "next/image";

export default function RealComparisonNoticeSection() {
  return (
    <section
      id="how-we-compare"
      aria-labelledby="real-comparison-heading"
      className="scroll-mt-36 bg-white py-[36px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex items-start gap-4 rounded-[14px] border border-[#F0B429] border-l-[5px] bg-white px-[22px] py-5 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FBEFC9]">
            <Image
              src="/Images/compare-bundle-savings/icons/real-comparison-icon.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2
              id="real-comparison-heading"
              className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#0E2F52]"
            >
              A real comparison — not a discount generator
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#475467]">
              Every difference here comes from comparing a bundle with the same services taken
              separately, at the same premises, same scope, same VAT basis, same mandatory charges,
              same promotional periods, same contract term and same calculation period. If we
              can&rsquo;t build that equivalent reference, we won&rsquo;t show a saving —
              we&rsquo;ll show the eligible products and a plain reason. Figures are illustrative
              and confirmed only in a quote.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
