"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AvailabilityCtaBanner() {
  return (
    <section className="relative w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[260px] overflow-hidden rounded-[28px] bg-[#0b2d4d] shadow-[0_24px_55px_-22px_rgba(11,45,77,0.55)] sm:min-h-[290px] sm:rounded-[32px]">
          {/* Background Image */}
          <Image
            src="/Images/christmas/14.png"
            alt="Modern home exterior at dusk for broadband availability check"
            fill
            className="object-cover object-right"
          />

          {/* Dark Blue Gradient Overlay (Stronger Left, Fading Right) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(9, 36, 61, 0.95) 0%, rgba(11, 45, 77, 0.82) 46%, rgba(11, 45, 77, 0.28) 100%)",
            }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="relative z-10 flex min-h-[260px] flex-col justify-center px-6 py-10 sm:min-h-[290px] sm:px-12 lg:px-14">
            <div className="max-w-[520px]">
              <h2 className="text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[42px]">
                See what&apos;s available
                <br />
                at your address
              </h2>

              <p className="mt-3.5 max-w-[430px] text-sm leading-[1.6] text-[#d5e5f4] sm:text-[15px]">
                Check your postcode to see your plans, actual speed, contract
                options and every cost before you order.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5b43c] px-6 py-3 text-sm font-semibold text-[#0c2640] shadow-[0_12px_24px_-6px_rgba(245,180,60,0.6)] transition hover:bg-[#e8a62d]"
                >
                  Check availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full border border-white/75 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition hover:border-white hover:bg-white/15"
                >
                  Compare plans
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
