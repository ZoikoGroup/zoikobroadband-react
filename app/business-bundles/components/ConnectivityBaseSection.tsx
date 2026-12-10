import Image from "next/image";

const CONNECTIVITY_OPTIONS = [
  {
    icon: "/Images/business-bundles/icons/full-fibre-icon.svg",
    title: "Full Fibre (FTTP)",
    description:
      "Fibre to your premises where it’s built — typically the highest, most consistent speeds.",
  },
  {
    icon: "/Images/business-bundles/icons/part-fibre-icon.svg",
    title: "Part Fibre (SOGEA)",
    description:
      "A dependable option where full fibre isn’t yet available — speeds are line-dependent.",
  },
  {
    icon: "/Images/business-bundles/icons/confirmed-per-site-icon.svg",
    title: "Confirmed per site",
    description:
      "What’s available differs by address — even within a postcode. We check your exact premises.",
  },
] as const;

export default function ConnectivityBaseSection() {
  return (
    <section
      id="connectivity-base"
      aria-labelledby="connectivity-base-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Your connectivity base
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="connectivity-base-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Every bundle starts with connectivity
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            The broadband base depends on your premises — we check it before anything else.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {CONNECTIVITY_OPTIONS.map((item) => (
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
