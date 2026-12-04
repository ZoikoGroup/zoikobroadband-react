import Link from "next/link";
import { Info } from "lucide-react";
import { Container } from "./ui";

const LEVELS = [
  {
    name: "Core protection",
    text: "Secure connectivity with essential protections to discuss.",
    rows: [
      ["Includes", "Connectivity + firewall"],
      ["Best for", "Starter scope"],
      ["Notes", "VPN where offered"],
      ["Availability", "Per site"],
    ],
  },
  {
    name: "Enhanced protection",
    text: "Adds threat protection and backup options, where available.",
    rows: [
      ["Includes", "+ threat protection"],
      ["Best for", "Growing businesses"],
      ["Notes", "Backup & recovery options"],
      ["Availability", "Per site"],
    ],
  },
  {
    name: "Managed / bespoke",
    text: "A specialist-designed mix for complex or multi-site needs.",
    rows: [
      ["Includes", "Designed with a specialist"],
      ["Best for", "Complex / multi-site"],
      ["Notes", "Monitoring only if contracted"],
      ["Availability", "Per site"],
    ],
  },
];

export default function ProtectionLevelsSection() {
  return (
    <section aria-labelledby="protection-levels-heading" className="bg-white py-10 sm:py-12">
      <Container>
        <h2 id="protection-levels-heading" className="sr-only">
          Illustrative protection levels
        </h2>
        <div className="flex items-start gap-3 rounded-2xl border border-[#F3DA94] bg-[#FEF8EA] px-5 py-4 text-sm leading-relaxed text-[#6B4A00]">
          <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#C8900A]" />
          <p>
            <strong className="text-[#5C3D00]">Illustrative example.</strong> These sample protection
            levels show how a bundle is shaped. Check your site above and talk to a specialist to
            confirm what&rsquo;s available and suitable. Prices exclude VAT and are confirmed per
            site. Nothing here is a live offer or guarantee.
          </p>
        </div>

        <ul className="mx-auto mt-6 grid max-w-[760px] gap-5 md:grid-cols-2">
          {LEVELS.map((level) => (
            <li key={level.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#C8900A]">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#F0B429]" />
                Protection level
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#0E2F52]">{level.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">{level.text}</p>

              <p className="mt-6 text-[32px] font-extrabold leading-tight tracking-tight text-[#0E2F52]">
                Scoped by site
              </p>
              <p className="mt-1 text-xs text-slate-500">Illustrative · designed with a specialist · ex VAT</p>

              <dl className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-sm">
                {level.rows.map(([k, v]) => (
                  <div key={k} className="flex items-start justify-between gap-4">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right font-semibold text-[#0E2F52]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto space-y-3 pt-6">
                <Link
                  href="#check-your-site"
                  className="flex w-full items-center justify-center rounded-lg bg-[#0B3A66] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0E2F52]"
                >
                  Check your site first
                </Link>
                <Link
                  href="#plan-a-bundle"
                  className="flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-[#0E2F52] transition-colors hover:border-[#0E2F52]"
                >
                  Ask a specialist
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-slate-500 sm:text-[13px]">
          Levels are a starting point for the conversation &mdash; your actual bundle, scope, price (ex
          VAT) and terms are designed with a specialist.
        </p>
      </Container>
    </section>
  );
}
