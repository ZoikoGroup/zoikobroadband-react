import Image from "next/image";
import Link from "next/link";

export type InfoCardData = {
  icon: string;
  title: string;
  body: string;
  link?: { prefix: string; label: string; href: string; suffix?: string };
};

const linkClass =
  "font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]";

export default function InfoCard({ icon, title, body, link }: InfoCardData) {
  return (
    <article className="h-full rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
      <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
        <Image
          src={`/Images/how-switching-works/icons/${icon}.svg`}
          alt=""
          width={22}
          height={22}
          aria-hidden="true"
        />
      </span>
      <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
        {title}
      </h3>
      <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
        {body}
        {link ? (
          <>
            {link.prefix}
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
            {link.suffix ?? "."}
          </>
        ) : null}
      </p>
    </article>
  );
}
