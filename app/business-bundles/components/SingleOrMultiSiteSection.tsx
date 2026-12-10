import Image from "next/image";
import Link from "next/link";

export default function SingleOrMultiSiteSection() {
  return (
    <section
      id="single-or-multi-site"
      aria-labelledby="single-or-multi-site-heading"
      className="scroll-mt-36 bg-white pt-[52px] pb-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Single or multi-site?
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="single-or-multi-site-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            One location, or several?
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            The right path depends on how many sites you&rsquo;re connecting. They&rsquo;re handled
            differently.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[860px] space-y-4">
          <div className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/business-bundles/icons/single-site-icon.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </div>
            <h3 className="mb-2 [font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              A single site
            </h3>
            <p className="text-[14px] leading-[22.4px] text-[#475467]">
              One premises. Choose a bundle, check availability at your address, and get a quote — a
              standard business order.
            </p>
          </div>

          <div className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/business-bundles/icons/multi-site-icon.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </div>
            <h3 className="mb-2 [font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              Several sites
            </h3>
            <p className="text-[14px] leading-[22.4px] text-[#475467]">
              A multi-site estate is planned with a specialist — each location checked separately.
              See the{" "}
              <Link
                href="/multi-site-bundle"
                className="font-semibold text-[#1C4C7C] underline-offset-4 hover:underline"
              >
                Multi-site Bundle
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
