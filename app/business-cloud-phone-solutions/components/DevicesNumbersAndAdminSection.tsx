import React from "react";
import Link from "next/link";
import { Smartphone, AlignLeft, User, Blocks } from "lucide-react";

export default function DevicesNumbersAndAdminSection() {
  return (
    <section
      id="devices-and-numbers"
      aria-label="Devices, numbers and admin"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              DEVICES &amp; NUMBERS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Devices, numbers and admin
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            How people connect, what happens to your numbers, and who manages it
            &mdash; confirmed for your setup.
          </p>
        </div>

        {/* 4-Column Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Devices & apps */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                <Smartphone className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                Devices &amp; apps
              </h3>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Desk phones, computer softphone or a mobile app &mdash; we check
                device and OS compatibility before assuming anything.
              </p>
            </div>
          </div>

          {/* Card 2: Your numbers */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                <AlignLeft className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                Your numbers
              </h3>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Keep existing numbers or add new ones. Keeping a number needs a
                porting check first &mdash; see{" "}
                <Link
                  href="/keep-your-number"
                  className="text-[#0A3A66] font-semibold hover:underline underline-offset-2 transition-colors"
                >
                  Keep Your Number
                </Link>
                ; it&apos;s never automatic.
              </p>
            </div>
          </div>

          {/* Card 3: Roles & admin */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                <User className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                Roles &amp; admin
              </h3>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Everyday users and admins can be separated, so the right people
                manage routing and settings. Confirmed for your account.
              </p>
            </div>
          </div>

          {/* Card 4: Integrations */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                <Blocks className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                Integrations
              </h3>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                CRM, calendar or collaboration links where an approved
                integration exists &mdash; with consent and the right
                permissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
