import { Metadata } from "next";
import { OnlineSafetyHero, OnlineSafetySections } from "./components";

export const metadata: Metadata = {
  title: "Online Safety | Spot & Report Scams | Zoiko Broadband",
  description:
    "Learn how to spot scams, protect your Zoiko account, keep children safer online and report suspicious messages through verified routes.",
};

export default function OnlineSafetyPage() {
  return (
    <main>
      <OnlineSafetyHero />
      <OnlineSafetySections />
    </main>
  );
}
