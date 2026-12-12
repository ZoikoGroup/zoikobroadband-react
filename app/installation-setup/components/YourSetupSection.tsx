import Image from "next/image";
import Link from "next/link";

export default function YourSetupSection() {
  return (
    <section
      id="your-setup"
      aria-labelledby="installation-your-setup-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Your setup
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="installation-your-setup-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What kind of setup is this?
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            The steps differ by place and stage. This is to point you the right way &mdash; it
            doesn&rsquo;t look up your account.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          <article className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/installation-setup/icons/setup-home-business.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </span>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              Home or business
            </h3>
            <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
              Home setups are usually simpler; business setups may involve extensions, equipment or
              multiple sites. Pick the one that fits.
            </p>
          </article>

          <article className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/installation-setup/icons/setup-new-migrating.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </span>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              New, migrating or installed
            </h3>
            <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
              Setting up for the first time, moving from a traditional line, or already installed
              and checking it works &mdash; the next steps differ.
            </p>
          </article>

          <article className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
            <span className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#EAF2FB]">
              <Image
                src="/Images/installation-setup/icons/setup-existing-order.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
            </span>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
              Already have an order?
            </h3>
            <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">
              Check your installation status in your account &mdash; we won&rsquo;t look up order
              details from this page.{" "}
              <Link
                href="/login"
                className="font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]"
              >
                Sign in to check status
              </Link>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
