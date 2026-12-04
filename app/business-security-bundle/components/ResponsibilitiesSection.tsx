import { Info, Lock, Shield } from "lucide-react";
import { Container, IconTile, SectionHeader } from "./ui";

const CARDS = [
  {
    icon: Shield,
    title: "What a service does",
    text: "Each protection does a specific job — we explain its scope and limits, not a blanket claim of safety.",
  },
  {
    icon: Lock,
    title: "What you manage",
    text: "Strong passwords, MFA, updates, staff awareness and least privilege matter alongside any service.",
  },
  {
    icon: Info,
    title: "What no one can promise",
    text: "No product guarantees you’ll never be affected. We plan to reduce risk sensibly — and we won’t pretend otherwise.",
  },
];

export default function ResponsibilitiesSection() {
  return (
    <section
      id="responsibilities"
      aria-labelledby="responsibilities-heading"
      className="scroll-mt-36 bg-[#F4F8FD] py-16 sm:py-20"
    >
      <Container>
        <SectionHeader
          id="responsibilities-heading"
          eyebrow="Responsibilities"
          title="Security is shared — and layered"
          intro="No single product keeps a business safe. Good security combines services, settings and habits. We’re clear about what’s yours, what’s ours, and what no product can promise."
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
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

        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F4F8FD] px-6 py-5">
          <IconTile>
            <Info aria-hidden className="h-5 w-5" />
          </IconTile>
          <div>
            <h3 className="text-base font-bold text-[#0E2F52] sm:text-[17px]">
              Not a compliance or certification claim
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              A security bundle helps, but it isn&rsquo;t a guarantee of regulatory compliance or
              certification. For complex or high-risk needs, we&rsquo;ll arrange a specialist review.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
