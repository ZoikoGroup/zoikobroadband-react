import Image from "next/image";
import Link from "next/link";

const RELATED_PAGES = [
  { label: "Compare costs", href: "#compare-costs" },
  { label: "See Your Savings", href: "/see-your-savings" },
  { label: "Compare Home Bundles", href: "/compare-home-bundles" },
  { label: "Compare Business Bundles", href: "/compare-business-bundles" },
  { label: "Bundle Terms & Eligibility", href: "/bundle-terms-elligibility" },
  { label: "All Bundles", href: "/bundles" },
] as const;

export default function CompareBundleSavingsRelatedPages() {
  return (
    <section
      aria-labelledby="cbs-related-pages-heading"
      className="bg-white py-[56px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Keep exploring
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="cbs-related-pages-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Related pages
          </h2>
        </div>

        <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED_PAGES.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group flex items-center justify-between gap-4 rounded-[12px] border border-[#CBD9E8] bg-white px-5 py-[18px] shadow-[0_1px_2px_0_rgba(12,42,74,0.06)] transition-colors hover:border-[#0A3A66]"
              >
                <span className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-semibold leading-[25.6px] text-[#0E2F52]">
                  {item.label}
                </span>
                <Image
                  src="/Images/compare-bundle-savings/icons/arrow-right-related.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
