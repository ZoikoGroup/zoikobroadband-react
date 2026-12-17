import { Metadata } from "next";
import { CustomerFaqsHero, CustomerFaqsSections } from "./components";

export const metadata: Metadata = {
  title: "Customer FAQs | Zoiko Broadband Help & Answers",
  description:
    "Clear answers to common Zoiko Broadband questions — getting started, billing, your account, Wi-Fi and technical help, moving and switching, and phone safety.",
};

export default function CustomerFaqsPage() {
  return (
    <main>
      <CustomerFaqsHero />
      <CustomerFaqsSections />
    </main>
  );
}
