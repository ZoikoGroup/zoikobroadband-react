import Image from "next/image";

export default function EssentialKitWarningSection() {
  return (
    <section aria-label="Essential equipment warning" className="bg-[#F5F8FC] py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-[#F3C0B5] bg-[#FEF3F0] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#FBE0D8]">
            <Image
              src="/Images/equipment-returns/icons/essential-warning.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#8A2318]">
              Don&rsquo;t remove anything essential
            </h2>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#8A3B31]">
              Don&rsquo;t unplug, remove or return the ONT, or any equipment a care alarm, telecare,
              medical or accessibility device depends on &mdash; doing so could cut off a line
              someone relies on. If you&rsquo;re not sure, ask us first. A digital phone may not
              work in a power cut, so keep a charged mobile, and for emergencies call 999.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
