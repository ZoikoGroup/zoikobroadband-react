import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Container } from "./ui";

export default function CoverageAddressCallout() {
  return (
    <section
      id="check-your-address"
      aria-labelledby="check-address-heading"
      className="scroll-mt-36 bg-[#F4F8FD] py-14 sm:py-16"
    >
      <Container>
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-[#0E2F52] border-l-[6px] bg-white px-5 py-6 sm:flex-row sm:px-7">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F1FB] text-[#0E2F52]">
            <MapPin aria-hidden className="h-5 w-5" />
          </span>
          <div>
            <h2 id="check-address-heading" className="text-base font-bold text-[#0E2F52] sm:text-lg">
              Want a real answer for your property?
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              These FAQs explain how coverage works in general. To see what can actually be offered at
              your home or business &mdash; full fibre, part fibre, or neither &mdash; check your exact
              address.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/check-availability"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-5 py-3 text-sm font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
              >
                Check Broadband Availability
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/check-my-postcode"
                className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-[#0E2F52] transition-colors hover:border-[#0E2F52]"
              >
                Address Checker
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
