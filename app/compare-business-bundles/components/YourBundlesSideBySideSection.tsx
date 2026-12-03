import React from "react";
import { Info } from "lucide-react";

export default function YourBundlesSideBySideSection() {
  return (
    <section
      id="comparison"
      aria-label="Your bundles, side by side"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COMPARISON
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Your bundles, side by side
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Inclusions and monthly cost (ex VAT). Cost differences are shown
            plainly against the lowest selected &mdash; not labelled a
            &ldquo;saving&rdquo;.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-[#EEF4FA] border border-slate-200/80 rounded-2xl px-5 py-4 sm:px-6 flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-[#DCE8F5] text-[#0A3A66] flex items-center justify-center shrink-0">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Nothing selected yet
            </h3>
            <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
              Pick 2&ndash;3 bundles above and choose &ldquo;Compare
              selected&rdquo; to see them here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
