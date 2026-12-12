"use client";

import { type FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  {
    id: "returning-equipment",
    title: "Returning equipment",
    subtitle: "I think I need to send something back",
  },
  {
    id: "faulty-or-replacement",
    title: "Faulty or replacement",
    subtitle: "Something isn’t working",
  },
  {
    id: "not-sure-what-i-have",
    title: "Not sure what I have",
    subtitle: "Is it mine, or do I return it?",
  },
  {
    id: "recycling",
    title: "Recycling",
    subtitle: "How to dispose of old kit",
  },
] as const;

export default function AskAboutReturnFormSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name so our team knows who to ask for.");
      return;
    }
    if (!contact.trim()) {
      setError("Please tell us how to reach you (email or preferred contact method).");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box above if you agree to be contacted about this.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedTopics([]);
    setName("");
    setContact("");
    setDetails("");
    setConsent(false);
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="ask-about-a-return"
      aria-labelledby="ask-about-return-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Ask about a return
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="ask-about-return-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Ask us about equipment or a return
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            Tell us what you have and what you&rsquo;d like to do. This sends a request &mdash; it
            isn&rsquo;t a booked return, and we&rsquo;ll confirm what applies and any next steps.
            Don&rsquo;t send anything back until it&rsquo;s confirmed.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[820px]">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[22px] border border-[#CBD9E8] bg-white p-[26px] shadow-[0_10px_30px_0_rgba(12,42,74,0.08)]"
          >
            {submitted ? (
              <div
                role="status"
                className="rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] p-6 text-left"
              >
                <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[18px] font-bold text-[#0E2F52]">
                  Thanks, {name.trim()} &mdash; we&rsquo;ve noted your request
                </h3>
                <p className="mt-2 text-[14.5px] leading-[23.2px] text-[#475467]">
                  This isn&rsquo;t a booked courier or dispatch, and nothing is charged here. Our
                  support team will confirm what equipment you have and any next steps using{" "}
                  <span className="font-semibold text-[#0E2F52]">{contact.trim()}</span>. Please
                  don&rsquo;t unplug essential kit or post anything back until it&rsquo;s confirmed.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-[10px] border border-[#CBD9E8] bg-white px-4 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[14px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5F8FC]"
                  >
                    Ask another question
                  </button>
                  <Link
                    href="/contact-us"
                    className="rounded-[10px] bg-[#F0B429] px-5 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[14px] font-bold text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
                  >
                    Go to Contact Support
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <fieldset>
                  <legend className="[font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[24px] text-[#0E2F52]">
                    What&rsquo;s this about?{" "}
                    <span className="font-normal text-[#667085]">(optional &mdash; tick any)</span>
                  </legend>

                  <div className="mt-[10px] grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {TOPICS.map((topic) => {
                      const checked = selectedTopics.includes(topic.id);
                      return (
                        <label
                          key={topic.id}
                          className={`flex cursor-pointer items-center gap-[14px] rounded-[12px] border-[1.5px] px-[18px] py-[15px] transition-colors ${
                            checked
                              ? "border-[#0A3A66] bg-[#F4F9FF]"
                              : "border-[#CBD9E8] bg-white hover:border-[#93A8BF]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTopic(topic.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2 transition-colors ${
                              checked
                                ? "border-[#0A3A66] bg-[#0A3A66]"
                                : "border-[#CBD9E8] bg-white"
                            }`}
                          >
                            {checked ? (
                              <span className="h-2 w-2 rounded-full bg-white" />
                            ) : null}
                          </span>
                          <span className="min-w-0">
                            <span className="block [font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                              {topic.title}
                            </span>
                            <span className="block text-[12.5px] leading-[20px] text-[#667085]">
                              {topic.subtitle}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-[18px] grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="equipment-return-name"
                      className="block text-[13px] font-semibold leading-[20.8px] text-[#0E2F52]"
                    >
                      Your name
                    </label>
                    <input
                      id="equipment-return-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      className="mt-1.5 h-[51px] w-full rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-3.5 text-[15px] text-[#0E2F52] outline-none transition-colors focus:border-[#0A3A66]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="equipment-return-contact"
                      className="block text-[13px] font-semibold leading-[20.8px] text-[#0E2F52]"
                    >
                      How to reach you{" "}
                      <span className="font-normal text-[#667085]">(email or preferred way)</span>
                    </label>
                    <input
                      id="equipment-return-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      autoComplete="email"
                      className="mt-1.5 h-[51px] w-full rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-3.5 text-[15px] text-[#0E2F52] outline-none transition-colors focus:border-[#0A3A66]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="equipment-return-details"
                    className="block text-[13px] font-semibold leading-[20.8px] text-[#0E2F52]"
                  >
                    What do you have, and what would you like to do?{" "}
                    <span className="font-normal text-[#667085]">(optional)</span>
                  </label>
                  <textarea
                    id="equipment-return-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe the equipment (don’t include serial numbers, passwords or card details) and whether anything on the line is essential, like a care alarm."
                    className="mt-1.5 min-h-[99px] w-full rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-3.5 py-3 text-[15px] leading-[24px] text-[#0E2F52] placeholder:text-[#757575] outline-none transition-colors focus:border-[#0A3A66]"
                  />
                </div>

                <label className="mt-4 flex cursor-pointer items-start gap-[14px] rounded-[12px] border border-[#CBD9E8] bg-white px-[18px] py-4">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[7px] border-2 transition-colors ${
                      consent
                        ? "border-[#0A3A66] bg-[#0A3A66] text-white"
                        : "border-[#CBD9E8] bg-white"
                    }`}
                  >
                    {consent ? (
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                        <path
                          d="M1 5L4.5 8.5L11 1.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block [font-family:var(--font-jakarta),sans-serif] text-[15px] font-semibold leading-[24px] text-[#0E2F52]">
                      I agree to be contacted about this
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-[22px] text-[#475467]">
                      We&rsquo;ll use your details only to help with your equipment or return, in
                      line with our{" "}
                      <Link
                        href="/privacy-notice"
                        className="font-semibold text-[#0E2F52] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0E2F52]"
                      >
                        Privacy Notice
                      </Link>
                      . This box is not pre-ticked.
                    </span>
                  </span>
                </label>

                {error ? (
                  <p role="alert" className="mt-3 text-[13.5px] font-semibold text-[#8A2318]">
                    {error}
                  </p>
                ) : null}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-[9px] rounded-[10px] bg-[#F0B429] px-[22px] py-[13px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[20px] text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
                  >
                    <span>Send to our team</span>
                    <Image
                      src="/Images/equipment-returns/icons/arrow-right-navy.svg"
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden="true"
                    />
                  </button>
                  <p className="text-[12.5px] leading-[20px] text-[#667085]">
                    A request, not a booked return. We&rsquo;ll confirm what applies.
                  </p>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
