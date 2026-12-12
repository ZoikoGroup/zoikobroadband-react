import Image from "next/image";

export default function PropertyCheckNoticeSection() {
  return (
    <section aria-label="Property level availability notice" className="bg-white pt-9">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F0B429] border-l-[5px] bg-white px-[22px] py-5 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)] sm:flex-row">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#FBEFC9]">
            <Image
              src="/Images/contact-support/icons/notice-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[16px] font-bold leading-[18.4px] text-[#0E2F52]">
              A property-level check &mdash; not a postcode promise
            </h2>
            <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#475467]">
              Availability is decided at your exact address, not from a postcode, and it can differ
              between neighbouring premises. We show an honest result and don&rsquo;t claim coverage
              everywhere. If we can&rsquo;t offer broadband at your address, we won&rsquo;t tell you
              there&rsquo;s no broadband &mdash; other providers or technologies may still serve it.
              Nothing here is an order, and we don&rsquo;t look up any account records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
