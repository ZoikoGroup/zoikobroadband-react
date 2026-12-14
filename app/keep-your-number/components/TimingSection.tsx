import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    title: "Request",
    body: "You ask us to look into keeping your number — a non-binding inquiry.",
  },
  {
    title: "Validate",
    body: "We check the details and eligibility with your current provider.",
  },
  {
    title: "Confirm date",
    body: "A transfer date is agreed with you — not assumed, and not guessed.",
  },
  {
    title: "Prepare & execute",
    body: "Everything is set up and the transfer is carried out on the agreed date.",
  },
  {
    title: "Test",
    body: "We confirm the number works on your new service — checked, not assumed.",
  },
  {
    title: "Keep service until then",
    body: "Your old line stays active until the transfer completes — never cancel it first.",
    highlight: true,
  },
] as const;

export default function TimingSection() {
  return (
    <section id="timing" aria-labelledby="timing-heading" className="scroll-mt-36 bg-white py-[72px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="timing-heading"
          eyebrow="Timing"
          title="What happens, and when"
          description="There’s no fixed timescale — a date is only set once your transfer is confirmed. The steps are always the same."
        />

        <ol className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
          {STEPS.map((step, index) => {
            const highlight = "highlight" in step && step.highlight;
            return (
              <li key={step.title} className="flex items-start gap-[14px]">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold ${
                    highlight ? "bg-[#0A3A66] text-white" : "bg-[#FBEFC9] text-[#B7830B]"
                  }`}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 rounded-[14px] border border-[#CBD9E8] bg-white px-[18px] py-4 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
                  <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold leading-[22px] text-[#0E2F52]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[21.6px] text-[#475467]">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
