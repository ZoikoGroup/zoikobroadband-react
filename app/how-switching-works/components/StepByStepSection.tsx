import SectionHeading from "./SectionHeading";

const BADGE_STYLES = [
  "bg-[#EAF2FB] text-[#0A3A66]",
  "bg-[#FBEFC9] text-[#8A6100]",
  "bg-[#E7F5EC] text-[#1F7A43]",
] as const;

const STEPS = [
  {
    title: "You contact your new provider",
    body: "You ask your chosen new provider to switch you. You don’t need to contact your old provider to cancel — the process handles it.",
  },
  {
    title: "You get switching information",
    body: "Before you commit, you’re given clear information — what’s changing, any implications for your current service, and any charges your old provider may apply.",
  },
  {
    title: "You give informed consent",
    body: "You confirm you want to go ahead, having seen the information. Only then does the switch proceed — it isn’t done without your say-so.",
  },
  {
    title: "The switch is arranged",
    body: "Your new and old providers coordinate the switch behind the scenes, and a date is agreed with you — not guessed.",
  },
  {
    title: "Activation is confirmed",
    body: "Your new service starts and your old one stops. Activation is confirmed to you — a date in a plan isn’t the same as a confirmed activation.",
  },
  {
    title: "You check it works",
    body: "Once live, test your service — and if you have voice, check it with an ordinary (non-999) call.",
  },
] as const;

export default function StepByStepSection() {
  return (
    <section
      id="step-by-step"
      aria-labelledby="step-by-step-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeading
          id="step-by-step-heading"
          eyebrow="Step by step"
          title="How One Touch Switch works"
          description="The UK’s switching process is designed so your new provider does the work. Here’s what happens."
        />

        <ol className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold leading-[20px] ${
                  BADGE_STYLES[index % BADGE_STYLES.length]
                }`}
              >
                Step {index + 1}
              </span>
              <h3 className="mt-4 [font-family:var(--font-jakarta),sans-serif] text-[16.5px] font-bold leading-[18.98px] text-[#0E2F52]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[22.4px] text-[#475467]">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-center text-[13px] leading-[20.8px] text-[#667085]">
          This describes the general process. It doesn&rsquo;t mean a switch has started for you, or
          that any provider has been contacted.
        </p>
      </div>
    </section>
  );
}
