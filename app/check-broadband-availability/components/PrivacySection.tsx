import { Info, Lock, ShieldCheck } from "lucide-react";
import { Container, InfoCardGrid, SectionHeader, type InfoCardItem } from "./ui";

const POINTS: InfoCardItem[] = [
  {
    icon: ShieldCheck,
    title: "No account lookup",
    body: "Checking availability doesn’t show anyone’s account, current resident or previous contract — it only checks what can be offered at the address.",
  },
  {
    icon: Info,
    title: "Serviceability only",
    body: "It tells you whether broadband can be delivered to a premises — not who lives there or what they pay.",
  },
  {
    icon: Lock,
    title: "No order from here",
    body: "A result isn’t an order or a contract. You choose a plan and confirm everything separately, if you want to.",
  },
];

export default function PrivacySection() {
  return (
    <section
      id="your-privacy"
      aria-labelledby="privacy-heading"
      className="scroll-mt-36 bg-white py-16 sm:py-20"
    >
      <Container>
        <SectionHeader
          id="privacy-heading"
          eyebrow="Your privacy"
          title="What this check does and doesn’t do"
          intro="A straightforward, privacy-safe check."
        />
        <InfoCardGrid items={POINTS} />
      </Container>
    </section>
  );
}
