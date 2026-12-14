import InfoCard, { type InfoCardData } from "./InfoCard";
import SectionHeading from "./SectionHeading";

const CARDS: InfoCardData[] = [
  {
    icon: "timing-clock",
    title: "Indicative vs confirmed dates",
    body: "An early, indicative date is a guide — it isn’t a confirmed activation date. A confirmed date is one agreed with you as part of your switch. We won’t present a guess as a promise.",
  },
  {
    icon: "timing-calendar",
    title: "Possible charges",
    body: "If you’re in a minimum term, your old provider may apply early-exit charges. You’ll be told about any charges before you commit, so you can decide — we don’t state another provider’s figures here.",
  },
];

export default function DatesChargesSection() {
  return (
    <section
      id="dates-charges"
      aria-labelledby="dates-charges-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="dates-charges-heading"
          eyebrow="Dates & charges"
          title="Timing and costs, honestly"
          description="Two things people often misunderstand about switching."
        />

        <div className="mx-auto mt-10 flex max-w-[860px] flex-col gap-4">
          {CARDS.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
