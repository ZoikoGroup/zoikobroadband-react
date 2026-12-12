import Image from "next/image";

const SETUP_PATHS = [
  {
    icon: "/Images/installation-setup/icons/path-self-install.svg",
    title: "Self-install",
    description:
      "Where supported (often part fibre / SOGEA), you connect the supplied kit yourself using the guide for your model — the quickest route.",
  },
  {
    icon: "/Images/installation-setup/icons/path-engineer-visit.svg",
    title: "Engineer visit",
    description:
      "Full fibre to a new property often needs an engineer to bring the connection in and fit an ONT. Attendance and date are confirmed in your order, not assumed.",
  },
  {
    icon: "/Images/installation-setup/icons/path-existing-ont.svg",
    title: "Existing ONT",
    description:
      "If fibre already terminates at an ONT, setup may just be connecting your router — only if self-install is explicitly authorised. Don’t touch the fibre.",
  },
  {
    icon: "/Images/installation-setup/icons/path-not-sure.svg",
    title: "Not sure yet?",
    description:
      "Your order confirms your path. Check your account or ask us — don’t guess, and don’t start rewiring.",
  },
] as const;

export default function SetupPathsSection() {
  return (
    <section
      id="install-method"
      aria-labelledby="setup-paths-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Setup paths
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="setup-paths-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Find your setup path
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Which applies depends on your order and address. We won&rsquo;t promise an engineer
            where one isn&rsquo;t confirmed, or self-install where it isn&rsquo;t supported &mdash;
            your order confirms it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {SETUP_PATHS.map((item) => (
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
              src="/Images/installation-setup/icons/path-equipment-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              Follow the guide for your equipment
            </h3>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              We won&rsquo;t show steps for a specific router model here, because labels and ports
              vary. Use the instructions supplied for your kit &mdash; connect to the router or
              adapter, not the old telephone wall socket, and don&rsquo;t rewire or factory reset.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
