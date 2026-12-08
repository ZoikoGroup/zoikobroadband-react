import { Container, SectionHeader } from "./ui";

const OPTIONS = [
  {
    status: "Confirm with specialist",
    title: "Managed firewall",
    text: "Help control what reaches your network. Set up and managed to your rules — not a guarantee against every threat.",
  },
  {
    status: "Confirm with specialist",
    title: "VPN / secure remote access",
    text: "Encrypted access for staff working away from the office, where offered for your setup.",
  },
  {
    status: "Confirm with specialist",
    title: "Threat protection",
    text: "Filtering and protection features where available. We describe what a feature does, not an absolute promise to stop everything.",
  },
  {
    status: "Confirm with specialist",
    title: "Secure connectivity",
    text: "Your business broadband base, with options like a static IP where needed. See Static IP Options.",
  },
  {
    status: "Confirm with specialist",
    title: "Backup & recovery",
    text: "Options to help you recover data and keep working after a problem, where offered.",
  },
  {
    status: "Only if contracted",
    title: "Monitoring & support",
    text: "Any monitoring or support window is only what your contract includes. We won’t imply 24/7 monitoring or a response time that isn’t in your plan.",
  },
];

export default function ProtectionOptionsSection() {
  return (
    <section
      id="protection-options"
      aria-labelledby="protection-options-heading"
      className="scroll-mt-36 bg-white py-16 sm:py-20"
    >
      <Container>
        <SectionHeader
          id="protection-options-heading"
          eyebrow="Protection options"
          title="What can go in a security bundle"
          intro="Common protection areas to discuss. Availability depends on your plan and site, and each is confirmed with a specialist — treat these as a starting point, not a bundled promise. We don’t claim guaranteed outcomes."
        />

        <ul className="mt-12">
          {OPTIONS.map((o) => (
            <li
              key={o.title}
              className="-mt-px rounded-2xl border border-slate-200 bg-white px-6 py-7 first:mt-0"
            >
              <p className="text-sm text-slate-600 sm:text-[15px]">{o.status}</p>
              <h3 className="mt-3 text-base font-bold text-[#0E2F52] sm:text-[17px]">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{o.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-slate-500 sm:text-[13px]">
          If a protection can&rsquo;t be confirmed for your plan, we say &ldquo;confirm with our
          team&rdquo; rather than imply it&rsquo;s included or guaranteed.
        </p>
      </Container>
    </section>
  );
}
