import Image from "next/image";
import InfoCard, { type InfoCardData } from "./InfoCard";

const CARDS: InfoCardData[] = [
  {
    icon: "eligibility-geography",
    title: "Geography",
    body: "Where the number is from and where the service will be can affect whether it can transfer.",
  },
  {
    icon: "eligibility-provider",
    title: "Current provider",
    body: "Transfers depend on the losing provider’s processes and the status of your account with them.",
  },
  {
    icon: "eligibility-account",
    title: "Account status",
    body: "The account must be in order and the request made by someone authorised to do so.",
  },
  {
    icon: "eligibility-number-type",
    title: "Number type",
    body: "Single numbers, several numbers or a range (DDI block) are handled differently — ranges often need specialist review.",
  },
];

export default function EligibilitySection() {
  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Eligibility
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="eligibility-heading"
            className="mx-auto mt-3 max-w-[680px] [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            What affects whether a number can move
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Keeping a number is common, but always{" "}
            <strong className="font-bold text-[#475467]">subject to verification</strong>. We
            can&rsquo;t confirm eligibility from this page &mdash; these are the things we check.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start gap-4 rounded-[14px] border border-[#CBD9E8] bg-[#F1F7FD] px-6 py-[22px] sm:flex-row">
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[11px] bg-[#E3EEF9]">
            <Image
              src="/Images/keep-your-number/icons/provisional-info.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </span>
          <div>
            <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
              Every result is provisional
            </h3>
            <p className="mt-1 text-[14px] leading-[22.4px] text-[#475467]">
              We don&rsquo;t do a real-time check with your old provider here, and we won&rsquo;t
              show account details. Any guidance on this page is &ldquo;subject to
              verification&rdquo; until our team confirms it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
