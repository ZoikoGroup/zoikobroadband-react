import InfoCard, { type InfoCardData } from "./InfoCard";
import SectionHeading from "./SectionHeading";

const CARDS: InfoCardData[] = [
  {
    icon: "costs-charges",
    title: "Any charges",
    body: "We don’t add a charge just to transfer a number in. Any costs for your chosen service or your old provider’s contract are confirmed separately — your current provider can confirm their own charges.",
  },
  {
    icon: "costs-broadband",
    title: "Broadband & your line",
    body: "If your phone shares a line or service with your broadband, we check how a transfer affects both — so you don’t lose one while sorting out the other.",
  },
  {
    icon: "costs-reachable",
    title: "Staying reachable",
    body: "Around the transfer we check calls reach you — an inbound test and, where needed, a safe rollback plan. Keep your current service active until it’s confirmed.",
  },
];

export default function CostsContinuitySection() {
  return (
    <section id="costs" aria-labelledby="costs-heading" className="scroll-mt-36 bg-white pb-[72px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="costs-heading"
          eyebrow="Costs & continuity"
          title="Charges, your broadband, and staying reachable"
          description="A few practical points that come up when a number moves — set out honestly, with no surprises."
        />

        <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {CARDS.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
