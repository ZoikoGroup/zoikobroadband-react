import InfoCard, { type InfoCardData } from "./InfoCard";
import SectionHeading from "./SectionHeading";

const CARDS: InfoCardData[] = [
  {
    icon: "porting-donor",
    title: "Donor (losing) provider",
    body: "The provider you’re leaving. They release the number once the transfer is validated. Keep your account with them active until then.",
  },
  {
    icon: "porting-recipient",
    title: "Recipient (gaining) provider",
    body: "The provider you’re moving to — Zoiko. We request the transfer, agree a date and carry it out once it’s confirmed.",
  },
  {
    icon: "porting-stages",
    title: "Confirmation stages",
    body: "A transfer is requested, validated with the old provider, scheduled, carried out and tested. Nothing happens to your number without those checks.",
  },
];

export default function HowPortingWorksSection() {
  return (
    <section
      id="how-porting-works"
      aria-labelledby="how-porting-works-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="how-porting-works-heading"
          eyebrow="How porting works"
          title="Transferring a number, in plain English"
          description="“Porting” means moving a phone number from one provider to another so you can keep it. Two providers are involved, and each has a role."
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
