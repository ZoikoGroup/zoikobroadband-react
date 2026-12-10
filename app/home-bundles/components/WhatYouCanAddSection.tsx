import Image from "next/image";

const ADD_ON_ITEMS = [
  {
    icon: "/Images/home-bundles/icons/add-home-phone.svg",
    title: "A home phone",
    description:
      "A digital landline over your broadband — keep your number with a porting check.",
  },
  {
    icon: "/Images/home-bundles/icons/add-mobile.svg",
    title: "Mobile",
    description:
      "A SIM or eSIM with data and calls — coverage confirmed, not assumed.",
  },
  {
    icon: "/Images/home-bundles/icons/add-tv.svg",
    title: "TV",
    description:
      "TV over the internet, app or box, where available — channels confirmed before you order.",
  },
  {
    icon: "/Images/home-bundles/icons/add-connected-home.svg",
    title: "Connected home",
    description:
      "Whole-home Wi-Fi coverage and optional connected devices, sized to your home.",
  },
] as const;

export default function WhatYouCanAddSection() {
  return (
    <section
      id="what-you-can-add"
      aria-labelledby="what-you-can-add-heading"
      className="scroll-mt-36 bg-white pt-[52px] pb-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            What you can add
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="what-you-can-add-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Broadband, plus what suits your home
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            Broadband is the base. Add a home phone, mobile, TV or a connected-home setup — take
            only what you want.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {ADD_ON_ITEMS.map((item) => (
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
