import {
  ArrowLeftRight,
  BookOpen,
  Briefcase,
  CircleUserRound,
  Headphones,
  House,
  Info,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type FooterLink = { name: string; href: string };
export type FooterSection = { id: string; title: string; icon: LucideIcon; links: FooterLink[] };

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    id: "home-broadband",
    title: "Home Broadband",
    icon: House,
    links: [
      { name: "All Home Broadband Plans", href: "/all-broadband-deals" },
      { name: "Full Fibre (FTTP)", href: "/full-fibre" },
      { name: "Part Fibre (SOGEA)", href: "/part-fibre" },
      { name: "Compare Plans & Speeds", href: "/compare-plans" },
      { name: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
    ],
  },
  {
    id: "business-broadband",
    title: "Business Broadband",
    icon: Briefcase,
    links: [
      { name: "Business Broadband Plans", href: "/business-broadband-plans" },
      { name: "Business Full Fibre", href: "/business-full-fibre" },
      { name: "Static IP Options", href: "/business-broadband" },
      { name: "Multi-site Connectivity", href: "/multi-site-phone-connectivity" },
      { name: "Request a Tailored Quote", href: "/request-a-tailored-quote" },
    ],
  },
  {
    id: "digital-lines",
    title: "Digital Lines",
    icon: Phone,
    links: [
      { name: "Home Digital Phone", href: "/home-digital-phone" },
      { name: "Business VoIP", href: "/business-voip" },
      { name: "Cloud Phone Solutions", href: "/cloud-phone-solutions" },
      { name: "Keep Your Number", href: "/digital-keep-your-number" },
      { name: "Emergency Calling Guide", href: "/emergency-calling-guidance" },
    ],
  },
  {
    id: "bundles",
    title: "Bundles",
    icon: Layers,
    links: [
      { name: "Home Bundles", href: "/bundles" },
      { name: "Business Bundles", href: "/compare-business-bundles" },
      { name: "Broadband & Mobile", href: "/broadband-mobile" },
      { name: "Compare Bundle Savings", href: "/see-your-savings" },
      { name: "Bundle Terms & Eligibility", href: "/bundle-terms-elligibility" },
    ],
  },
  {
    id: "check-availability",
    title: "Check Availability",
    icon: MapPin,
    links: [
      { name: "Check Broadband Availability", href: "/check-availability" },
      { name: "Address Checker", href: "/address-checker" },
      { name: "Find Your Plan", href: "/find-your-plan" },
      { name: "Broadband Coverage FAQs", href: "/check-my-postcode" },
      { name: "Installation Availability", href: "/installation-availability" },
    ],
  },
  {
    id: "switching",
    title: "Switching & Moving",
    icon: ArrowLeftRight,
    links: [
      { name: "Switch to Zoiko", href: "/switch-to-zoiko" },
      { name: "Moving Home", href: "/moving-home" },
      { name: "How Switching Works", href: "/setup-installation" },
      { name: "Keep Your Number", href: "/keep-your-phone-number" },
      { name: "Installation & Set-up", href: "/installation-setup" },
    ],
  },
  {
    id: "help",
    title: "Help & Support",
    icon: Headphones,
    links: [
      { name: "Help Centre & FAQs", href: "/help-centre-faqs" },
      { name: "Broadband Troubleshooting", href: "/help-broadband-troubleshooting" },
      { name: "Report a Fault", href: "/report-a-fault" },
      { name: "Service Status & Updates", href: "/service-status-updates" },
      { name: "Contact Support", href: "/contact-us" },
    ],
  },
  {
    id: "account",
    title: "My Account",
    icon: CircleUserRound,
    links: [
      { name: "Log In to My Account", href: "/login" },
      { name: "Track Your Order", href: "/track-your-order" },
      { name: "Billing & Payments", href: "/payments-billing" },
      { name: "Manage Your Services", href: "/managed-services" },
      { name: "Account Security", href: "/dashboard" },
    ],
  },
  {
    id: "wifi",
    title: "Wi-Fi & Equipment",
    icon: Wifi,
    links: [
      { name: "Routers & Wi-Fi", href: "/wifi-router-support" },
      { name: "Installation Guides", href: "/installation-setup-guides" },
      { name: "Improve Your Wi-Fi", href: "/change-wi-fi-channel" },
      { name: "Equipment & Returns", href: "/get-help" },
      { name: "Digital Phone Set-up", href: "/digital-lines" },
    ],
  },
  {
    id: "guides",
    title: "Guides & Advice",
    icon: BookOpen,
    links: [
      { name: "Fibre Explained", href: "/blogs" },
      { name: "Broadband Speed Guide", href: "/wired-a-wireless-speed" },
      { name: "Switching Guides", href: "/blogs" },
      { name: "Online Safety", href: "/security-online-safety" },
      { name: "Customer FAQs", href: "/get-help" },
    ],
  },
  {
    id: "about",
    title: "About Zoiko",
    icon: Info,
    links: [
      { name: "Why Choose Zoiko", href: "/why-zoiko" },
      { name: "About Us", href: "/about-us" },
      { name: "Our Connectivity Approach", href: "/ofcom-speed-commitment" },
      { name: "Careers", href: "/careers" },
      { name: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    id: "legal",
    title: "Legal & Trust",
    icon: ShieldCheck,
    links: [
      { name: "Terms & Conditions", href: "/terms-and-conditions" },
      { name: "Privacy Notice", href: "/privacy-notice" },
      { name: "Cookie Policy & Settings", href: "/cookies-policy" },
      { name: "Complaints & ADR", href: "/complaints-resolution" },
      { name: "Accessibility & Inclusion", href: "/accessibility-statement" },
    ],
  },
];

export const BOTTOM_LINKS: FooterLink[] = [
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "Privacy Notice", href: "/privacy-notice" },
  { name: "Cookie Policy", href: "/cookies-policy" },
  { name: "Cookie Settings", href: "/cookies-policy" },
  { name: "Accessibility", href: "/accessibility-support" },
  { name: "Complaints & ADR", href: "/complaints-resolution" },
  { name: "Digital Voice 999 Guidance", href: "/digital-lines" },
  // Kept from the previous footer so no page loses its footer link
  { name: "Refer a Friend", href: "/refer-a-friend" },
  { name: "Our Sustainability", href: "/our-sustainability" },
  { name: "Zoiko Group", href: "/zoiko-group" },
  { name: "Partners & Affiliations", href: "/partnership" },
];
