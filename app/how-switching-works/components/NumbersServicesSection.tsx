import InfoCard, { type InfoCardData } from "./InfoCard";
import SectionHeading from "./SectionHeading";

const CARDS: InfoCardData[] = [
  {
    icon: "service-phone",
    title: "Your phone number",
    body: "If you have a phone number, it can often transfer as part of the switch — but it isn’t automatic, and eligibility is checked.",
    link: { prefix: " See ", label: "Keep My Number", href: "/keep-my-number" },
  },
  {
    icon: "service-email",
    title: "Email & add-ons",
    body: "Services linked to your old provider — like a provider email address or TV add-ons — may stop when you switch. Check what you rely on first.",
  },
  {
    icon: "service-care",
    title: "Care & critical lines",
    body: "If anything relies on your line for care or telecare, plan the switch carefully so cover stays in place. Tell your providers.",
  },
];

export default function NumbersServicesSection() {
  return (
    <section
      id="numbers-services"
      aria-labelledby="numbers-services-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="numbers-services-heading"
          eyebrow="Numbers & services"
          title="Your number and linked services"
          description="A switch can affect more than your broadband — worth understanding before you decide."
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
