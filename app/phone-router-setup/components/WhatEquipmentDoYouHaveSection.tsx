"use client";

import React, { useState } from "react";
import { Router, Cable, Plug, Smartphone, Info } from "lucide-react";

interface EquipmentCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly checkHint: string;
}

const EQUIPMENT_CARDS: readonly EquipmentCardItem[] = [
  {
    id: "your-router",
    icon: Router,
    title: "Your router",
    description:
      "Note the make, model and revision (often on a label). The right guide depends on it.",
    checkHint:
      "Check the base or rear label for the exact router model and hardware revision before changing cables.",
  },
  {
    id: "an-ont-full-fibre",
    icon: Cable,
    title: "An ONT (full fibre)",
    description:
      "A small indoor box the fibre terminates at. Some homes have one; many don\u2019t \u2014 don\u2019t assume.",
    checkHint:
      "Only check status lights on an existing ONT \u2014 do not unplug or disturb fibre patch leads.",
  },
  {
    id: "an-adapter-ata",
    icon: Plug,
    title: "An adapter (ATA)",
    description:
      "Some setups use a small adapter to connect a standard phone \u2014 use its supplied guide.",
    checkHint:
      "Confirm whether your voice port is built into the router or uses a separate analog telephone adapter.",
  },
  {
    id: "your-handset",
    icon: Smartphone,
    title: "Your handset",
    description:
      "Many standard phones work; some older or specialist ones may not. Check before switching.",
    checkHint:
      "Verify handset compatibility and cord type before unplugging your existing telephone.",
  },
] as const;

export default function WhatEquipmentDoYouHaveSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleEquipment = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedItems = EQUIPMENT_CARDS.filter((item) =>
    checkedIds.includes(item.id),
  );

  return (
    <section
      id="identify-kit"
      aria-label="What equipment do you have?"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              IDENTIFY KIT
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What equipment do you have?
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Setup depends on your exact kit. Knowing these before you start
            means you follow the right guide &mdash; and don&apos;t touch
            anything you shouldn&apos;t.
          </p>
        </div>

        {/* 4-Column Equipment Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {EQUIPMENT_CARDS.map((card) => {
            const IconComponent = card.icon;
            const isChecked = checkedIds.includes(card.id);

            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleEquipment(card.id)}
                className={`rounded-2xl p-6 text-left flex flex-col justify-between transition-all cursor-pointer ${
                  isChecked
                    ? "bg-white border-[1.5px] border-[#073763] shadow-sm"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Power Supply Safety Notice */}
        <div className="bg-[#F4F9FF] border border-[#CBD9E8] rounded-2xl px-6 py-4 sm:px-7 sm:py-5 flex items-start gap-4 shadow-2xs">
          <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Only use approved power supplies
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Use the power adapter supplied with your equipment. Don&apos;t
              substitute an unapproved one &mdash; it can damage the kit or be
              unsafe.
            </p>
          </div>
        </div>

        {/* Selected Equipment Reminder Note */}
        {selectedItems.length > 0 && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 space-y-2 text-xs sm:text-[13px] text-gray-600"
          >
            <div className="font-bold text-[#0E2F52]">
              Noted equipment ({selectedItems.length}):
            </div>
            <ul className="space-y-1">
              {selectedItems.map((item) => (
                <li key={item.id}>
                  <strong className="font-semibold text-[#0E2F52]">
                    {item.title}:
                  </strong>{" "}
                  {item.checkHint}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
