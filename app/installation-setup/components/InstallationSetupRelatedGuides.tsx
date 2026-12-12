import Image from "next/image";
import Link from "next/link";

const RELATED_GUIDES = [
  { label: "How Digital Voice Works", href: "/how-digital-voice-works" },
  { label: "Moving to Digital Voice", href: "/moving-to-digital-voice" },
  { label: "Help & Troubleshooting", href: "/digital-lines-voip-help" },
  { label: "Keep Your Phone Number", href: "/keep-your-phone-number" },
  { label: "Emergency Calling Guide", href: "/emergency-calling-guidance" },
  { label: "Service Status", href: "/service-status-updates" },
] as const;

export default function InstallationSetupRelatedGuides() {
  return (
    <section
      aria-labelledby="installation-related-heading"
      className="bg-[#F5F8FC] py-[56px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Keep exploring
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="installation-related-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Related guides
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED_GUIDES.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center justify-between gap-4 rounded-[12px] border border-[#CBD9E8] bg-white px-5 py-[18px] shadow-[0_1px_2px_0_rgba(12,42,74,0.06)] transition-colors hover:border-[#0A3A66]"
            >
              <span className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[22px] text-[#0E2F52]">
                {item.label}
              </span>
              <Image
                src="/Images/installation-setup/icons/arrow-right-related.svg"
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
