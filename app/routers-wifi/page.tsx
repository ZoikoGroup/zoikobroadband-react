import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
  RoutersWifiHero,
  RoutersWifiSubNav,
  SafetyFirstSection,
  RoutersWifiFaqSection,
  RoutersWifiRelatedPages,
  RoutersWifiCtaSection,
} from "./components";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Routers & Wi-Fi | Zoiko Broadband",
  description:
    "Understand your router and get the most from your Wi-Fi safely. Identify equipment, tell a Wi-Fi issue from a service fault, and follow your model's official guide.",
};

export default function RoutersWifiPage() {
  return (
    <div
      className={`${jakarta.variable} ${inter.variable} [font-family:var(--font-inter),sans-serif] antialiased`}
    >
      <RoutersWifiHero />
      <RoutersWifiSubNav />
      <SafetyFirstSection />
      <RoutersWifiFaqSection />
      <RoutersWifiRelatedPages />
      <RoutersWifiCtaSection />
    </div>
  );
}
