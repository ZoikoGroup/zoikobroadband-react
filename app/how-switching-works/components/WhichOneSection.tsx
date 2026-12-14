import InfoCard, { type InfoCardData } from "./InfoCard";
import SectionHeading from "./SectionHeading";

const CARDS: InfoCardData[] = [
  {
    icon: "type-switch",
    title: "Switching provider",
    body: "Moving from one broadband provider to another at the same address. One Touch Switch applies to eligible switches — the focus of this page.",
  },
  {
    icon: "type-moving",
    title: "Moving home",
    body: "Taking your service to a new address. That’s a house move, not a switch",
    link: { prefix: " — see ", label: "Moving Home", href: "/moving-home" },
  },
  {
    icon: "type-upgrade",
    title: "Upgrading with one provider",
    body: "Changing plan while staying with the same provider isn’t a switch",
    link: { prefix: " — see ", label: "Change My Plan", href: "/change-my-plan" },
  },
];

export default function WhichOneSection() {
  return (
    <section
      id="which-one"
      aria-labelledby="which-one-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="which-one-heading"
          eyebrow="Switch, move or upgrade?"
          title="Which one are you doing?"
          description="These are different things with different processes — it helps to know which applies."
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
