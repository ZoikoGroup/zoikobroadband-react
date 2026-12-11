import { AlertTriangle, Check, CircleMinus, Clock, Info, LayoutList } from "lucide-react";
import { Container, InfoCardGrid, SectionHeader, type InfoCardItem } from "./ui";

const RESULTS: InfoCardItem[] = [
  {
    icon: Check,
    title: "Available",
    tile: "bg-[#E6F6EC] text-[#22A04B]",
    body: "We can offer broadband at your premises — full fibre or part fibre, shown as an estimate. You’ll still confirm the plan, speed and price before you order.",
  },
  {
    icon: Clock,
    title: "Subject to checks",
    tile: "bg-[#FDF0CC] text-[#C8900A]",
    body: "It looks possible but needs an extra check before we can confirm — we won’t show a “yes” we can’t stand behind.",
  },
  {
    icon: LayoutList,
    title: "Planned",
    body: "A build may be planned for your area. It isn’t available yet — you can register interest and we’ll be honest about timing (we won’t promise a date).",
  },
  {
    icon: CircleMinus,
    title: "Not available from Zoiko",
    body: "We can’t offer broadband here right now. That doesn’t mean there’s no broadband — we won’t guess, and other providers or technologies may still serve your address.",
  },
  {
    icon: Info,
    title: "Couldn’t check",
    body: "A temporary problem means we couldn’t check your premises — that’s different from “not available”. Try again shortly or get help.",
  },
  {
    icon: AlertTriangle,
    title: "Can’t be installed",
    tile: "bg-[#FDECEA] text-[#C2402F]",
    body: "Occasionally a property can’t be connected for a technical reason. We’ll explain why and what, if anything, could change it.",
  },
];

export default function ResultMeaningSection() {
  return (
    <section
      id="what-results-mean"
      aria-labelledby="results-heading"
      className="scroll-mt-36 bg-[#F4F8FD] py-16 sm:py-20"
    >
      <Container>
        <SectionHeader
          id="results-heading"
          eyebrow="What results mean"
          title="Reading your result honestly"
          intro="We show the real state for your premises — and never dress up an uncertain one as a yes, or an outage as a no."
        />
        <InfoCardGrid items={RESULTS} />
      </Container>
    </section>
  );
}
