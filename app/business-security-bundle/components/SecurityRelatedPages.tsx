import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeader } from "./ui";

const PAGES = [
  { label: "Plan a bundle", href: "#plan-a-bundle" },
  { label: "Static IP Options", href: "/business-broadband" },
  { label: "Multi-site Connectivity", href: "/multi-site-connectivity" },
  { label: "Compare Business Bundles", href: "/compare-business-bundles" },
  { label: "Request a Tailored Quote", href: "/request-a-tailored-quote" },
  { label: "Business Support & SLAs", href: "/business-support" },
];

export default function SecurityRelatedPages() {
  return (
    <section aria-labelledby="related-heading" className="bg-[#F4F8FD] py-16">
      <Container>
        <SectionHeader id="related-heading" eyebrow="Keep exploring" title="Related pages" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAGES.map((p) => (
            <li key={p.label}>
              <Link
                href={p.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-5 text-[15px] font-medium text-[#0E2F52] transition-colors hover:border-[#0E2F52]"
              >
                {p.label}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
