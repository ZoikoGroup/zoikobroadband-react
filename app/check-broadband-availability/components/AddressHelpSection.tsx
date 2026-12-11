import { Clock, Mail, MapPin } from "lucide-react";
import { Container, InfoCardGrid, SectionHeader, type InfoCardItem } from "./ui";

const HELP: InfoCardItem[] = [
  {
    icon: MapPin,
    title: "Address not listed",
    body: "Check the postcode, or ask us to help find your premises — we won’t guess an address or claim a result without one.",
  },
  {
    icon: Mail,
    title: "Talk to us",
    body: "Prefer to ask a person? Our UK-based team can help check what’s possible for your home or business.",
  },
  {
    icon: Clock,
    title: "Planned areas",
    body: "If a build may be planned, register interest and we’ll let you know honestly — without promising a date.",
  },
];

export default function AddressHelpSection() {
  return (
    <section
      id="address-help"
      aria-labelledby="address-help-heading"
      className="scroll-mt-36 bg-[#F4F8FD] py-16 sm:py-20"
    >
      <Container>
        <SectionHeader
          id="address-help-heading"
          eyebrow="Get help"
          title="Address not found, or unsure?"
          intro="If your address isn’t listed or a result is unclear, we can help."
        />
        <InfoCardGrid items={HELP} />
      </Container>
    </section>
  );
}
