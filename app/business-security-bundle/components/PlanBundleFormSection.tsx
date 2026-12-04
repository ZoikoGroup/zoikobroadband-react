"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SectionHeader } from "./ui";

/*
 * Submits to the SAME existing endpoint and payload shape as
 * app/business-broadband/components/GetCustomQuote.tsx — no backend changes.
 * "What are you trying to protect?" goes into `additional_requirements`.
 */
const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const SIZES = ["1-10 employees", "11-50 employees", "50+ employees"];

const initial = {
  business_name: "",
  contact_name: "",
  email: "",
  phone_number: "",
  business_postcode: "",
  business_size: "",
  protect: "",
  consent: false,
};
type FormState = typeof initial;
type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.business_name.trim()) e.business_name = "Company name is required";
  if (!f.contact_name.trim()) e.contact_name = "Contact name is required";
  else if (!/^[A-Za-z\s'-]+$/.test(f.contact_name)) e.contact_name = "Enter a valid name";
  if (!f.email.trim()) e.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address";
  const phone = f.phone_number.trim().replace(/\s/g, "");
  if (!phone) e.phone_number = "Phone number is required";
  else if (!/^\+?[0-9]\d{9,14}$/.test(phone)) e.phone_number = "Enter a valid UK phone number";
  if (!f.business_postcode.trim()) e.business_postcode = "Business postcode is required";
  else if (!/^[A-Z]{1,2}[0-9][0-9A-Z]?\s?[0-9][A-Z]{2}$/i.test(f.business_postcode.trim()))
    e.business_postcode = "Enter a valid UK postcode";
  if (!f.business_size) e.business_size = "Please select a business size";
  if (!f.consent) e.consent = "Please tick the box so we can contact you about this enquiry";
  return e;
}

const inputCls =
  "h-[50px] w-full rounded-xl border bg-white px-4 text-[15px] text-[#0E2F52] outline-none transition focus:border-[#0B3A66] focus:ring-2 focus:ring-[#0B3A66]/20";

function Field({
  id,
  label,
  hint,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[13px] font-bold text-[#0E2F52]">
        {label}
        {hint && <span className="font-normal text-slate-500"> {hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function PlanBundleFormSection() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const set =
    (k: Exclude<keyof FormState, "consent">) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    };

  const border = (k: keyof FormState) => (errors[k] ? "border-red-500" : "border-slate-300");
  const a11y = (k: keyof FormState) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `sb-${k}-error` : undefined,
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSubmitting(true);
    const additional_requirements = [
      "Enquiry: Business Security Bundle",
      form.protect.trim() && `What we're trying to protect: ${form.protect.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch(`${API_URL}/api/business-broadband/business-inquiry/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_name: form.business_name,
          contact_name: form.contact_name,
          email: form.email,
          phone_number: form.phone_number.trim().replace(/\s/g, ""),
          business_postcode: form.business_postcode,
          business_size: form.business_size,
          additional_requirements,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Your enquiry has been submitted successfully!");
        setForm(initial);
      } else {
        toast.error("Failed to submit your enquiry. Please try again.");
      }
    } catch {
      toast.error("An error occurred while submitting your enquiry. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <section
      id="plan-a-bundle"
      aria-labelledby="plan-bundle-heading"
      className="scroll-mt-36 bg-[#F4F8FD] px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeader
        id="plan-bundle-heading"
        eyebrow="Plan a bundle"
        title={
          <>
            Plan your security bundle with a <br className="hidden sm:block" />
            specialist
          </>
        }
        intro="Tell us about your business and what you’re trying to protect. A specialist will review what’s suitable and verified for your site — and be honest about what each service does and doesn’t do. Nothing is ordered here, and there’s no pre-ticked marketing opt-in."
      />

      <form
        onSubmit={onSubmit}
        noValidate
        aria-labelledby="plan-bundle-heading"
        className="mx-auto mt-10 max-w-[820px] rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_30px_-14px_rgba(14,47,82,0.18)] sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sb-business_name" label="Company name" error={errors.business_name}>
            <input id="sb-business_name" value={form.business_name} onChange={set("business_name")} autoComplete="organization" className={`${inputCls} ${border("business_name")}`} {...a11y("business_name")} />
          </Field>
          <Field id="sb-contact_name" label="Contact name" error={errors.contact_name}>
            <input id="sb-contact_name" value={form.contact_name} onChange={set("contact_name")} autoComplete="name" className={`${inputCls} ${border("contact_name")}`} {...a11y("contact_name")} />
          </Field>
          <Field id="sb-email" label="Email" error={errors.email}>
            <input id="sb-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" className={`${inputCls} ${border("email")}`} {...a11y("email")} />
          </Field>
          <Field id="sb-business_postcode" label="Business postcode" error={errors.business_postcode}>
            <input id="sb-business_postcode" value={form.business_postcode} onChange={set("business_postcode")} autoComplete="postal-code" className={`${inputCls} ${border("business_postcode")}`} {...a11y("business_postcode")} />
          </Field>
          <Field id="sb-phone_number" label="Phone" error={errors.phone_number}>
            <input id="sb-phone_number" type="tel" value={form.phone_number} onChange={set("phone_number")} autoComplete="tel" className={`${inputCls} ${border("phone_number")}`} {...a11y("phone_number")} />
          </Field>
          <Field id="sb-business_size" label="Business size" error={errors.business_size}>
            <div className="relative">
              <select id="sb-business_size" value={form.business_size} onChange={set("business_size")} className={`${inputCls} ${border("business_size")} appearance-none pr-10`} {...a11y("business_size")}>
                <option value="">Select size</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            </div>
          </Field>
          <Field id="sb-protect" label="What are you trying to protect?" hint="(optional)" className="sm:col-span-2">
            <textarea
              id="sb-protect"
              rows={3}
              value={form.protect}
              onChange={set("protect")}
              placeholder="e.g. remote staff access, a point-of-sale network, customer data, multiple sites…"
              className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#0E2F52] outline-none transition placeholder:text-slate-400 focus:border-[#0B3A66] focus:ring-2 focus:ring-[#0B3A66]/20"
            />
          </Field>
        </div>

        <div className={`mt-5 rounded-xl border px-5 py-4 ${errors.consent ? "border-red-500" : "border-slate-200"}`}>
          <label htmlFor="sb-consent" className="flex cursor-pointer items-start gap-4">
            <input
              id="sb-consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => {
                setForm((f) => ({ ...f, consent: e.target.checked }));
                if (errors.consent) setErrors((er) => ({ ...er, consent: undefined }));
              }}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "sb-consent-error" : "sb-consent-note"}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#0B3A66]"
            />
            <span>
              <span className="block text-[15px] font-semibold text-[#0E2F52]">
                I agree to be contacted about this enquiry
              </span>
              <span id="sb-consent-note" className="mt-1 block text-xs text-slate-500 sm:text-[13px]">
                We&rsquo;ll use your details to respond, in line with our{" "}
                <Link href="/privacy-notice" className="underline underline-offset-2 hover:text-[#0E2F52]">
                  Privacy Notice
                </Link>
                . This box is not pre-ticked.
              </span>
            </span>
          </label>
          {errors.consent && (
            <p id="sb-consent-error" className="mt-2 text-sm text-red-600">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#F0B429] px-6 py-3.5 text-[15px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Plan my security bundle"}
            {!submitting && <ArrowRight aria-hidden className="h-4 w-4" />}
          </button>
          <p className="text-xs text-slate-500 sm:text-[13px]">
            We&rsquo;ll send a receipt reference and follow up by email.
          </p>
        </div>
      </form>
    </section>
  );
}
