import { CookiePolicyHero, CookiePolicySections } from "./components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies Policy & Usage | Zoiko Broadband",
  description:
    "Read Zoiko Broadband’s Cookies Policy to understand how we use cookies to enhance your browsing experience and how you can manage or disable them."

};
export default function CookiePolicySettingPage() {
  return (
    <main>
      <CookiePolicyHero />
      <CookiePolicySections />
    </main>
  );
}
