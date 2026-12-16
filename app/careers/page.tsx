import { Metadata } from "next";
import { CareersHero, CareersSections } from "./components";

export const metadata: Metadata = {
  title: "Careers at Zoiko Broadband | Join Our Team Now",
  description:
    "Discover career opportunities at Zoiko Broadband. Join a fast-growing telecom company, explore open roles, and take the next step in your career today.",
};

export default function CareersPage() {
  return (
    <main>
      <CareersHero />
      <CareersSections />
    </main>
  );
}
