import Image from "next/image";

const KIT_ITEMS = [
  {
    icon: "/Images/digital-phone-setup/icons/kit-router.svg",
    title: "Your router",
    description:
      "Note the make, model and revision (often on a label). The right guide depends on it.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/kit-ont.svg",
    title: "An ONT (full fibre)",
    description:
      "A small indoor box the fibre terminates at. Some homes have one; many don’t — don’t assume.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/kit-adapter.svg",
    title: "An adapter (ATA)",
    description:
      "Some setups use a small adapter to connect a standard phone — use its supplied guide.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/kit-handset.svg",
    title: "Your handset",
    description:
      "Many standard phones work; some older or specialist ones may not. Check before switching.",
  },
] as const;

export default function IdentifyKitSection() {
  return (
    <section
      id="identify-kit"
      aria-labelledby="identify-kit-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Identify kit
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="identify-kit-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What equipment do you have?
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Setup depends on your exact kit. Knowing these before you start means you follow the
            right guide &mdash; and don&rsquo;t touch anything you shouldn&rsquo;t.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {KIT_ITEMS.map((item) => (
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

        <div className="mt-6 flex flex-col items-start gap-4 rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#EAF2FB]">
            <Image
              src="/Images/digital-phone-setup/icons/kit-power-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              Only use approved power supplies
            </h3>
            <p className="mt-[5px] text-[14px] leading-[22.4px] text-[#475467]">
              Use the power adapter supplied with your equipment. Don&rsquo;t substitute an
              unapproved one &mdash; it can damage the kit or be unsafe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
