import Image from "next/image";

const SUPPORT_OPTIONS = [
  {
    icon: "/Images/installation-setup/icons/support-assisted.svg",
    title: "Assisted setup",
    description:
      "We can guide you through setup, or arrange support — especially if you have a care or safety dependency.",
  },
  {
    icon: "/Images/installation-setup/icons/support-without-phone.svg",
    title: "Help without your phone",
    description:
      "Reach us by email or the online help centre, or from a mobile — so you’re not stuck on a line that isn’t working.",
  },
  {
    icon: "/Images/installation-setup/icons/support-accessibility.svg",
    title: "Accessibility & carers",
    description:
      "Need another format, or support for a carer or family member? Ask — accessible help is available.",
  },
] as const;

export default function AssistedAccessibleSupportSection() {
  return (
    <section
      id="get-help"
      aria-labelledby="installation-assisted-support-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Get help
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="installation-assisted-support-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Assisted &amp; accessible support
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Prefer help setting up, or rely on your line for care? Use a route that doesn&rsquo;t
            need the affected phone.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {SUPPORT_OPTIONS.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
                <Image src={item.icon} alt="" width={22} height={22} aria-hidden="true" />
              </span>
              <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
