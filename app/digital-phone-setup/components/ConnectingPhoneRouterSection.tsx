import Image from "next/image";

const CONNECT_STEPS = [
  {
    icon: "/Images/digital-phone-setup/icons/connect-guide.svg",
    title: "Find your model guide",
    description:
      "Check the make, model and revision of your router/adapter, and use the official guide for it — that shows the assigned voice port.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/connect-ont.svg",
    title: "With or without an ONT",
    description:
      "Full fibre usually uses an ONT; other setups don’t. Connect to the router or adapter as your guide shows — don’t assume every home has an ONT.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/connect-port.svg",
    title: "Use the right port",
    description:
      "Plug the phone into the assigned voice port on the router or adapter — not the old telephone wall socket, and don’t rewire.",
  },
  {
    icon: "/Images/digital-phone-setup/icons/connect-no-reset.svg",
    title: "Don’t factory reset",
    description:
      "A factory reset isn’t part of normal setup and can make things worse. Only use an approved reset with guidance, or ask us.",
  },
] as const;

export default function ConnectingPhoneRouterSection() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-phone-router-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Connect
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="connect-phone-router-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Connecting your phone and router
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Use the guide supplied for your model. Equipment varies &mdash; some homes have an ONT,
            some don&rsquo;t &mdash; so we won&rsquo;t show steps for a specific model here.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {CONNECT_STEPS.map((item) => (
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
              src="/Images/digital-phone-setup/icons/connect-model-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              Can&rsquo;t identify your model?
            </h3>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              If you&rsquo;re not sure which device you have, don&rsquo;t guess at the wiring
              &mdash; ask us and we&rsquo;ll help identify it and point you to the right guide. We
              won&rsquo;t invent model-specific steps or labels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
