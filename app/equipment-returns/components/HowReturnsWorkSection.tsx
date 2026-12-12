import Image from "next/image";

const RETURN_STEPS = [
  {
    icon: "/Images/equipment-returns/icons/returns-authorise.svg",
    title: "We authorise it",
    description:
      "A return is set up and authorised with you, once we’ve confirmed what needs returning. A request from here isn’t a courier booking.",
  },
  {
    icon: "/Images/equipment-returns/icons/returns-labels.svg",
    title: "Labels & address come to you",
    description:
      "Any return label, address or packing details are provided to you directly when verified — we don’t publish them on this page.",
  },
  {
    icon: "/Images/equipment-returns/icons/returns-deadline.svg",
    title: "Any deadline or charge",
    description:
      "If there’s a return window or a charge for non-return, it’s set out in your contract and confirmed with you — we don’t state figures here.",
  },
] as const;

export default function HowReturnsWorkSection() {
  return (
    <section
      id="how-returns-work"
      aria-labelledby="how-returns-work-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            How returns work
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="how-returns-work-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Returning equipment, honestly
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            When something does need returning, here&rsquo;s how it works &mdash; nothing happens
            automatically from this page.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {RETURN_STEPS.map((item) => (
            <article
              key={item.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_2px_10px_0_rgba(12,42,74,0.04)]"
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
              src="/Images/equipment-returns/icons/returns-info-callout.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              A request isn&rsquo;t a dispatch, and delivery isn&rsquo;t confirmation
            </h3>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              Asking about a return starts the conversation &mdash; it isn&rsquo;t a booked courier.
              And if you post something back, delivery to a carrier isn&rsquo;t the same as us
              receiving and confirming it. We&rsquo;ll confirm when it&rsquo;s done.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
