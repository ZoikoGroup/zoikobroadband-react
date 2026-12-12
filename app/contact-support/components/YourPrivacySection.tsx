import Image from "next/image";

const PRIVACY_ITEMS = [
  {
    icon: "/Images/contact-support/icons/privacy-no-lookup.svg",
    title: "No account lookup",
    description:
      "Checking availability doesn’t show anyone’s account, current resident or previous contract — it only checks what can be offered at the address.",
  },
  {
    icon: "/Images/contact-support/icons/privacy-serviceability.svg",
    title: "Serviceability only",
    description:
      "It tells you whether broadband can be delivered to a premises — not who lives there or what they pay.",
  },
  {
    icon: "/Images/contact-support/icons/privacy-no-order.svg",
    title: "No order from here",
    description:
      "A result isn’t an order or a contract. You choose a plan and confirm everything separately, if you want to.",
  },
] as const;

export default function YourPrivacySection() {
  return (
    <section
      id="your-privacy"
      aria-labelledby="your-privacy-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Your privacy
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="your-privacy-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What this check does and doesn&rsquo;t do
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            A straightforward, privacy-safe check.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {PRIVACY_ITEMS.map((item) => (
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
