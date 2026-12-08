import { TriangleAlert } from "lucide-react";

export default function IncidentNotice() {
  return (
    <section
      id="in-an-incident"
      aria-labelledby="incident-heading"
      className="scroll-mt-36 bg-white px-4 py-16 sm:px-6"
    >
      <div className="mx-auto flex max-w-[1152px] items-start gap-4 rounded-2xl border border-[#F3DA94] border-l-[6px] border-l-[#F3DA94] bg-[#FEF8EA] px-5 py-5 sm:px-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FBEBC0] text-[#A66B00]">
          <TriangleAlert aria-hidden className="h-5 w-5" />
        </span>
        <div>
          <h2 id="incident-heading" className="text-base font-bold text-[#5C3D00]">
            Dealing with a security incident right now?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#7A5300] sm:text-[15px]">
            This page is for planning, not live incident response. If you&rsquo;re facing an active
            attack or breach, follow your own incident plan, contact your security provider, and
            report it through the proper channels. If you&rsquo;re an existing customer with a
            service-affecting issue, use your support route &mdash; and for fraud or crime, report to
            the relevant authorities.
          </p>
        </div>
      </div>
    </section>
  );
}
