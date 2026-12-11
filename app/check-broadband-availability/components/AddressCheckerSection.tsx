"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, MapPin } from "lucide-react";
import { SectionHeader } from "./ui";

interface FormattedAddress {
  readonly id?: string;
  readonly uprn?: string;
  readonly display: string;
  readonly city?: string;
  readonly postcode?: string;
}

const UK_POSTCODE_PATTERN = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

function normalizeUkPostcode(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  return cleaned.length > 3 ? `${cleaned.slice(0, -3)} ${cleaned.slice(-3)}` : cleaned;
}

function addressKey(address: FormattedAddress, index: number): string {
  return address.id || address.uprn || `${address.display}-${index}`;
}

/**
 * Postcode → premises lookup using the existing address search endpoint (same call as the
 * other availability pages). Once a premises is chosen we hand off to the full availability
 * journey rather than inventing a result on this page.
 */
export default function AddressCheckerSection() {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selected =
    selectedKey === null ? null : addresses.find((a, i) => addressKey(a, i) === selectedKey) ?? null;

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    setSelectedKey(null);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = postcode.trim().toUpperCase();

    if (!trimmed) {
      setError("Please enter your UK postcode.");
      return;
    }
    if (!UK_POSTCODE_PATTERN.test(trimmed)) {
      setError("Please enter a valid UK postcode (for example, SW1A 1AA).");
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    setSelectedKey(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: normalizeUkPostcode(trimmed) }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to find addresses for this postcode.");
      }
      if (!Array.isArray(data.addresses) || data.addresses.length === 0) {
        setError("No addresses found. Please check your postcode.");
        return;
      }
      setAddresses(data.addresses);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="check-availability"
      aria-labelledby="checker-heading"
      className="scroll-mt-36 bg-white px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeader
        id="checker-heading"
        eyebrow="Check availability"
        title={
          <>
            Enter your postcode, then choose your
            <br className="hidden sm:inline" /> address
          </>
        }
        intro="We resolve your exact premises before showing a result. This is a service check — no account is looked up, and nothing is ordered."
      />

      <div className="mx-auto mt-10 max-w-[600px] rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-6px_rgba(14,47,82,0.1)] sm:p-6">
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="cba-postcode-input" className="mb-2 block text-xs sm:text-[13px]">
            <span className="font-bold text-[#0E2F52]">Your UK postcode</span>{" "}
            <span className="text-slate-400">&mdash; for example, SW1A 1AA</span>
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="cba-postcode-input"
              type="text"
              autoComplete="postal-code"
              value={postcode}
              onChange={handlePostcodeChange}
              placeholder="e.g. SW1A 1AA"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "cba-postcode-error" : undefined}
              className="h-[46px] min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm text-[#0E2F52] placeholder:text-slate-400 focus:border-[#073763] focus:outline-none focus:ring-2 focus:ring-[#073763]/20"
            />
            <button
              type="submit"
              disabled={loading || !postcode.trim()}
              className="inline-flex h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#073763] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0E2F52] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                  Searching&hellip;
                </>
              ) : (
                "Find my address"
              )}
            </button>
          </div>

          {error && (
            <div
              id="cba-postcode-error"
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#F2C6BE] bg-[#FDF4F2] px-4 py-3 text-xs text-[#9E2A1C]"
            >
              <AlertCircle aria-hidden className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {addresses.length > 0 && (
          <div className="mt-6 border-t border-slate-100 pt-6">
            <p className="mb-3 text-xs font-bold text-[#0E2F52]">
              Choose your exact premises ({addresses.length} found)
            </p>
            <div
              role="radiogroup"
              aria-label="Choose your exact premises"
              className="max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200"
            >
              {addresses.map((address, index) => {
                const key = addressKey(address, index);
                const isSelected = key === selectedKey;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedKey(key)}
                    className={`flex w-full cursor-pointer items-start gap-3 p-4 text-left transition-colors ${
                      isSelected ? "bg-[#F4F8FD]" : "bg-white hover:bg-slate-50"
                    }`}
                  >
                    <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#073763]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold text-[#0E2F52]">{address.display}</span>
                      {(address.city || address.postcode) && (
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {[address.city, address.postcode].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </span>
                    {isSelected && <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#073763]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selected && (
          <div role="status" aria-live="polite" className="mt-5 rounded-2xl border border-slate-200 bg-[#F4F8FD] p-5">
            <p className="text-sm font-bold text-[#0E2F52]">Premises selected: {selected.display}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Next, we&rsquo;ll check the line or fibre connection serving this exact premises and show
              what can honestly be offered there. This is a service check, not an order.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/check-availability"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F0B429] px-5 py-3 text-sm font-bold text-[#0E2F52] transition-colors hover:bg-[#F5C242]"
              >
                See what&rsquo;s available
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedKey(null)}
                className="cursor-pointer text-xs font-bold text-[#073763] underline-offset-2 hover:underline"
              >
                Change address
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
