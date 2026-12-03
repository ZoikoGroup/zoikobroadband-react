"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Camera,
  Check,
  Clock,
  CreditCard,
  Info,
  Smartphone,
  Square,
  Star,
} from "lucide-react";

interface DeviceBulletItem {
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly text: string;
}

interface OptionalDeviceCardItem {
  readonly id: string;
  readonly title: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly bullets: readonly DeviceBulletItem[];
  readonly detailNote: string;
}

const OPTIONAL_CONNECTED_DEVICES: readonly OptionalDeviceCardItem[] = [
  {
    id: "smart-camera",
    title: "Smart camera",
    icon: Camera,
    bullets: [
      {
        icon: Check,
        text: "Model & revision confirmed for you",
      },
      {
        icon: Clock,
        text: "Support period shown separately",
      },
      {
        icon: CreditCard,
        text: "Any subscription is separate & optional",
      },
    ],
    detailNote:
      "Camera availability, hardware revision, support window and any optional cloud recording or subscription terms are confirmed separately before you decide.",
  },
  {
    id: "smart-doorbell",
    title: "Smart doorbell",
    icon: Smartphone,
    bullets: [
      {
        icon: Check,
        text: "Compatibility checked for your setup",
      },
      {
        icon: Clock,
        text: "OS/app requirements confirmed",
      },
      {
        icon: AlertTriangle,
        text: "Not a monitored security service",
      },
    ],
    detailNote:
      "Doorbell wiring or chime compatibility and supported OS/app versions are checked for your home; it is not a monitored alarm or emergency dispatch service.",
  },
  {
    id: "smart-hub-speaker",
    title: "Smart hub / speaker",
    icon: Clock,
    bullets: [
      {
        icon: Check,
        text: "Protocol & network needs confirmed",
      },
      {
        icon: Clock,
        text: "Vendor & support details shown",
      },
      {
        icon: Square,
        text: "Works with your Wi-Fi, where compatible",
      },
    ],
    detailNote:
      "Supported wireless protocols, vendor support details and Wi-Fi compatibility are set out clearly so you can check how they fit your existing setup.",
  },
  {
    id: "smart-plug-sensor",
    title: "Smart plug / sensor",
    icon: Star,
    bullets: [
      {
        icon: Check,
        text: "Model, hub and app confirmed",
      },
      {
        icon: Clock,
        text: "Support window stated up front",
      },
      {
        icon: Info,
        text: "Availability isn't the same as compatible",
      },
    ],
    detailNote:
      "Even when a plug or sensor can be supplied for your address, compatibility with your hub, app or room layout is checked separately.",
  },
] as const;

export default function OptionalConnectedDevicesSection() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);

  const activeDevice = OPTIONAL_CONNECTED_DEVICES.find(
    (device) => device.id === selectedDeviceId,
  );

  return (
    <section
      id="devices"
      aria-label="Optional connected devices"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              DEVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Optional connected devices
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Where offered for your home, you can add compatible devices. Each is
            shown honestly &mdash; model, support and any subscription are
            confirmed separately, and we don&apos;t claim a benefit we
            can&apos;t evidence.
          </p>
        </div>

        {/* 4-Column Device Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {OPTIONAL_CONNECTED_DEVICES.map((device) => {
            const HeaderIcon = device.icon;
            const isSelected = selectedDeviceId === device.id;

            return (
              <div
                key={device.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedDeviceId((prev) =>
                    prev === device.id ? null : device.id,
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDeviceId((prev) =>
                      prev === device.id ? null : device.id,
                    );
                  }
                }}
                className={`bg-white rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? "border-[1.5px] border-[#073763] shadow-sm"
                    : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  {/* Top Icon Badge */}
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-4 shrink-0">
                    <HeaderIcon className="w-4 h-4 stroke-[2]" />
                  </div>

                  {/* Device Title */}
                  <h3 className="text-sm font-extrabold text-[#0E2F52] mb-2.5 leading-snug">
                    {device.title}
                  </h3>

                  {/* Honest Attribute Bullets */}
                  <ul className="space-y-2 text-[11px] text-gray-600 leading-snug">
                    {device.bullets.map((bullet) => {
                      const BulletIcon = bullet.icon;
                      return (
                        <li
                          key={bullet.text}
                          className="flex items-start gap-2"
                        >
                          <BulletIcon
                            className="w-3.5 h-3.5 text-[#52606D] shrink-0 mt-0.5 stroke-[2]"
                            aria-hidden="true"
                          />
                          <span>{bullet.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Selected Device Note */}
        {activeDevice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 bg-white border border-gray-200/90 rounded-2xl px-5 py-3.5 text-xs text-gray-600 leading-relaxed"
          >
            <strong className="font-bold text-[#0E2F52]">
              {activeDevice.title}:
            </strong>{" "}
            {activeDevice.detailNote}
          </div>
        )}

        {/* Bottom Honest About Devices Callout */}
        <div className="mt-5 bg-[#EEF4FA] border border-slate-200/80 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-[#DCE8F5] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <div className="text-xs leading-relaxed">
            <h3 className="font-extrabold text-[#0E2F52] mb-0.5">
              Honest about devices
            </h3>
            <p className="text-gray-600">
              These are residential connected devices, not a monitored security
              or alarm service. We confirm the exact model and revision, how
              long it&apos;s supported, any required subscription, and whether
              it&apos;s compatible with your setup &mdash; a device being
              offered doesn&apos;t mean it&apos;s right for your home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
