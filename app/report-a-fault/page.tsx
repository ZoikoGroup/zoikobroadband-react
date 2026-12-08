import React from "react";

import { Metadata } from "next";

import { ReportAFaultHero, ReportAFaultSections } from "./components";

export const metadata: Metadata = {
  title: "Report a Fault | Zoiko Broadband Support Center",
  description:
    "Having broadband issues? Report a fault with Zoiko Broadband, and our team will help resolve your connection, speed, or service problem fast.",
};

export default function page() {
  return (
    <main>
      <ReportAFaultHero />
      <ReportAFaultSections />
    </main>
  );
}
