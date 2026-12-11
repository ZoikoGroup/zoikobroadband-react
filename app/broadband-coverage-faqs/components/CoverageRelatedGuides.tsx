import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeader } from "./ui";

const GUIDES = [
  { label: "Check Broadband Availability", href: "/check-availability" },
  { label: "Full Fibre (FTTP)", href: "/full-fibre" },
  { label: "Part Fibre (SOGEA)", href: "/part-fibre" },
  { label: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
  { label: "Installation Availability", href: "/setup-installation" },
  { label: "All Broadband Deals", href: "/all-broadband-deals" },
];

export default function CoverageRelatedGuides() {
  return (
    <section
      id="related-guides"
      aria-labelledby="related-guides-heading"
      className="scroll-mt-36 bg-white py-16"
    >
      <Container>
        <SectionHeader id="related-guides-heading" eyebrow="Keep exploring" title="Related guides" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.label}>
              <Link
                href={g.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-5 text-[15px] font-medium text-[#0E2F52] shadow-[0_1px_3px_rgba(14,47,82,0.06)] transition-colors hover:border-[#0E2F52]"
              >
                {g.label}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
