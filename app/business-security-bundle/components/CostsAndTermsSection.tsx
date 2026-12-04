import { CalendarDays, CreditCard, Info, UserRound } from "lucide-react";
import { Container, IconTile, SectionHeader } from "./ui";

const CARDS = [
  {
    icon: CreditCard,
    title: "Scoped per bundle",
    text: "Connectivity and each protection are priced for your scope (ex VAT) — no costs hidden in a headline.",
  },
  {
    icon: CalendarDays,
    title: "Terms & support",
    text: "Minimum term, any support window and what’s included are set out before you order.",
  },
  {
    icon: Info,
    title: "No assumed outcome",
    text: "We price services for what they do — never a “fully protected” claim or an implied guarantee.",
  },
  {
    icon: UserRound,
    title: "Existing customers",
    text: "Adding or changing protection is handled through a private entitlement review — not from this page.",
  },
];

export default function CostsAndTermsSection() {
  return (
    <section aria-labelledby="costs-heading" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeader
          id="costs-heading"
          eyebrow="Costs & terms"
          title="How a security bundle is priced"
          intro="We don’t show prices here because they depend on your scope and site. Your quote sets out the basis clearly."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <IconTile>
                <Icon aria-hidden className="h-5 w-5" />
              </IconTile>
              <h3 className="mt-5 text-base font-bold text-[#0E2F52] sm:text-[17px]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
