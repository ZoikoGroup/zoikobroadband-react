"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, MapPin } from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";
import { SectionHeader } from "./ui";

/*
 * Same address lookup the other bundle pages use
 * (see connected-home-bundle/OptionsCheckAvailabilitySection) —
 * existing /api/BritishTelecom/search-address route, unchanged.
 */
export default function SiteCheckSection() {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selected, setSelected] = useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = postcode.trim().toUpperCase();
    if (!trimmed) {
      setError("Enter a UK postcode (for example, SW1A 1AA) so we can look up matching addresses.");
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    setSelected(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: trimmed }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to find addresses for this postcode.");
      }
      if (!data.addresses || data.addresses.length === 0) {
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
      id="check-your-site"
      aria-labelledby="site-check-heading"
      className="scroll-mt-36 bg-[#F4F8FD] px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeader
        id="site-check-heading"
        eyebrow="Per-site check"
        title="Where do you need protection?"
        intro="Enter your postcode and choose your premises. Secure connectivity and protection options are confirmed per site — this is a service check, not an order."
      />

      <div className="mx-auto mt-10 max-w-[720px] rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_30px_-14px_rgba(14,47,82,0.18)] sm:p-7">
        <form onSubmit={onSubmit} noValidate>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-3">
            <div className="flex-1">
              <label htmlFor="security-site-postcode" className="mb-2 block text-[13px] text-[#0E2F52]">
                <span className="font-bold">Business postcode</span>{" "}
                <span className="text-slate-500">&mdash; for example, SW1A 1AA</span>
              </label>
              <input
                id="security-site-postcode"
                value={postcode}
                onChange={(e) => {
                  setPostcode(e.target.value);
                  setAddresses([]);
                  setSelected(null);
                  setError("");
                }}
                placeholder="e.g. SW1A 1AA"
                autoComplete="postal-code"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "security-site-postcode-error" : undefined}
                className="h-[50px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-[#0E2F52] placeholder:text-slate-400 focus:border-[#0B3A66] focus:outline-none focus:ring-2 focus:ring-[#0B3A66]/20"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[48px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0B3A66] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#0E2F52] disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0"
            >
              {loading ? (
                <>
                  <Loader2 aria-hidden className="mr-2 h-4 w-4 animate-spin" />
                  Searching…
                </>
              ) : (
                "Find address"
              )}
            </button>
          </div>

          {error && (
            <p id="security-site-postcode-error" role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}

          {addresses.length > 0 && (
            <div className="mt-5 border-t border-slate-100 pt-5">
              <p className="mb-3 text-sm font-bold text-[#0E2F52]">Select your premises</p>
              <div className="max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
                {addresses.map((address, index) => {
                  const isSelected = selected?.id === address.id && selected?.uprn === address.uprn;
                  return (
                    <button
                      key={address.id || address.uprn || `${address.display}-${index}`}
                      type="button"
                      onClick={() => setSelected(address)}
                      aria-pressed={isSelected}
                      className={`flex w-full cursor-pointer items-start gap-3 p-4 text-left transition-colors ${
                        isSelected ? "bg-blue-50" : "hover:bg-slate-50"
                      }`}
                    >
                      <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3A66]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-[#0E2F52]">{address.display}</span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {[address.city, address.postcode].filter(Boolean).join(", ")}
                        </span>
                      </span>
                      {isSelected && <CheckCircle2 aria-hidden className="h-5 w-5 shrink-0 text-green-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selected && (
            <div role="status" aria-live="polite" className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="mb-1 text-xs font-bold text-green-700">Selected premises</p>
              <p className="text-sm font-semibold text-[#0E2F52]">{selected.display}</p>
              <p className="mt-1 text-xs text-slate-600">
                A specialist can now confirm secure connectivity and protection options for this site.
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-2 cursor-pointer text-xs font-semibold text-[#0B3A66] hover:underline"
              >
                Change address
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
