import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

const RELATED_LINKS = [
  { label: "Switch to Zoiko", href: "/switch-to-zoiko" },
  { label: "Moving Home", href: "/moving-home" },
  { label: "Keep My Number", href: "/keep-my-number" },
  { label: "Change My Plan", href: "/change-my-plan" },
  { label: "Check Broadband Availability", href: "/check-broadband-availability" },
  { label: "Installation & Set-up", href: "/installation-setup" },
] as const;

export default function HowSwitchingWorksRelatedPages() {
  return (
    <section
      aria-labelledby="how-switching-related-heading"
      className="bg-[#F5F8FC] py-[56px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="how-switching-related-heading"
          eyebrow="Keep exploring"
          title="Related pages"
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center justify-between gap-4 rounded-[12px] border border-[#CBD9E8] bg-white px-5 py-[18px] shadow-[0_2px_10px_0_rgba(12,42,74,0.04)] transition-colors hover:border-[#0A3A66]"
            >
              <span className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[22px] text-[#0E2F52]">
                {item.label}
              </span>
              <Image
                src="/Images/how-switching-works/icons/arrow-right-related.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
