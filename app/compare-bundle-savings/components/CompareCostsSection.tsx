"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Loader2, MapPin } from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface IllustrativeBundleOption {
  readonly id: string;
  readonly name: string;
  readonly scope: string;
  readonly vatBasis: string;
  readonly term: string;
  readonly bundleMonthly: number | null;
  readonly separateMonthly: number | null;
  readonly reasonIfNotComparable?: string;
}

const ILLUSTRATIVE_BUNDLES: readonly IllustrativeBundleOption[] = [
  {
    id: "home-broadband-phone",
    name: "Full Fibre & Home Digital Phone",
    scope: "Fibre broadband + digital voice line (same address)",
    vatBasis: "Incl. VAT (consumer)",
    term: "24-month contract, standard monthly rate",
    bundleMonthly: 39,
    separateMonthly: 44,
  },
  {
    id: "home-broadband-mobile",
    name: "Broadband & Mobile Bundle",
    scope: "Fibre broadband + SIM-only mobile plan (same address)",
    vatBasis: "Incl. VAT (consumer)",
    term: "24-month contract, standard monthly rate",
    bundleMonthly: 45,
    separateMonthly: 51,
  },
  {
    id: "business-specialist",
    name: "Business Multi-site / Specialist Bundle",
    scope: "Multi-site connectivity & tailored voice/security scope",
    vatBasis: "Excl. VAT (business)",
    term: "Confirmed per site",
    bundleMonthly: null,
    separateMonthly: null,
    reasonIfNotComparable:
      "Multi-site and specialist-designed bundles don’t have a single standard off-the-shelf separate price. We’ll confirm pricing per premises in a tailored quote rather than invent a saving.",
  },
] as const;

export default function CompareCostsSection() {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<FormattedAddress | null>(null);
  const [selectedBundleId, setSelectedBundleId] = useState<string>(ILLUSTRATIVE_BUNDLES[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFindAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = postcode.trim().toUpperCase();
    if (!trimmed) {
      setError(
        "Enter a UK postcode (for example, SW1A 1AA) so we can look up matching addresses.",
      );
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    setSelectedAddress(null);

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

  const selectedBundle =
    ILLUSTRATIVE_BUNDLES.find((b) => b.id === selectedBundleId) ?? ILLUSTRATIVE_BUNDLES[0];

  const monthlyDiff =
    selectedBundle.bundleMonthly !== null && selectedBundle.separateMonthly !== null
      ? selectedBundle.separateMonthly - selectedBundle.bundleMonthly
      : null;

  return (
    <section
      id="compare-costs"
      aria-labelledby="compare-costs-heading"
      className="scroll-mt-36 bg-[#F5F8FC] py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Compare costs
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="compare-costs-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Compare a bundle&rsquo;s total cost
          </h2>

          <p className="mt-[14px] text-[16px] leading-[27.2px] text-[#667085] sm:text-[17px]">
            Confirm your address, choose a bundle, and we&rsquo;ll total it against taking the same
            services separately — on the same basis.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[820px]">
          <div className="mx-auto max-w-[720px] rounded-[22px] border border-[#CBD9E8] bg-white p-[26px] shadow-[0_10px_30px_0_rgba(12,42,74,0.08)]">
            <form onSubmit={handleFindAddress} noValidate>
              <label
                htmlFor="compare-savings-postcode"
                className="mb-1.5 block text-[13px] leading-[20.8px]"
              >
                <span className="font-semibold text-[#0E2F52]">Your UK postcode</span>{" "}
                <span className="text-[12.5px] text-[#667085]">
                  — for example, SW1A 1AA
                </span>
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  id="compare-savings-postcode"
                  type="text"
                  value={postcode}
                  onChange={(e) => {
                    setPostcode(e.target.value);
                    setAddresses([]);
                    setSelectedAddress(null);
                    setError("");
                  }}
                  placeholder="e.g. SW1A 1AA"
                  autoComplete="postal-code"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "compare-savings-postcode-error" : undefined}
                  className="h-[51px] flex-1 rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-[14px] text-[15px] text-[#0E2F52] placeholder:text-[#757575] focus:border-[#0A3A66] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-[51px] shrink-0 cursor-pointer items-center justify-center gap-[9px] rounded-[10px] bg-[#0A3A66] px-[22px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold text-white transition-colors hover:bg-[#0E2F52] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                      <span>Searching…</span>
                    </>
                  ) : (
                    <span>Find address</span>
                  )}
                </button>
              </div>

              {error && (
                <p
                  id="compare-savings-postcode-error"
                  role="alert"
                  className="mt-3 text-sm text-red-600"
                >
                  {error}
                </p>
              )}

              {addresses.length > 0 && !selectedAddress && (
                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <p className="mb-2.5 text-[13.5px] font-bold text-[#0E2F52]">
                    Select your exact premises
                  </p>
                  <div className="max-h-60 divide-y divide-[#E2E8F0] overflow-y-auto rounded-[12px] border border-[#CBD9E8]">
                    {addresses.map((address, idx) => (
                      <button
                        key={`${address.id ?? address.uprn ?? idx}`}
                        type="button"
                        onClick={() => setSelectedAddress(address)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13.5px] text-[#0E2F52] transition-colors hover:bg-[#F4F9FF]"
                      >
                        <span className="flex items-center gap-2.5">
                          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0A3A66]" />
                          <span>{address.display}</span>
                        </span>
                        <span className="shrink-0 font-semibold text-[#0A3A66]">Select</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedAddress && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#0A3A66]/25 bg-[#F4F9FF] px-4 py-3 text-[13.5px] text-[#0E2F52]">
                  <span className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{selectedAddress.display}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAddress(null)}
                    className="cursor-pointer text-[13px] font-semibold text-[#1C4C7C] underline-offset-4 hover:underline"
                  >
                    Change address
                  </button>
                </div>
              )}
            </form>
          </div>

          {!selectedAddress ? (
            <div className="mt-5 flex items-start gap-4 rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] px-6 py-[22px]">
              <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[11px] bg-[#EAF2FB]">
                <Image
                  src="/Images/compare-bundle-savings/icons/confirm-address-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </span>
              <div>
                <h3 className="[font-family:var(--font-jakarta),sans-serif] text-[17px] font-bold leading-[19.55px] text-[#0E2F52]">
                  Confirm your address to compare
                </h3>
                <p className="mt-[5px] text-[14px] leading-[22.4px] text-[#475467]">
                  We don&rsquo;t show a figure from a postcode alone. Confirm your exact premises
                  above and we&rsquo;ll compare on a fair basis.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-[14px] border border-[#CBD9E8] bg-white p-6 shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]">
              <div className="flex flex-wrap gap-2">
                {ILLUSTRATIVE_BUNDLES.map((bundle) => {
                  const active = bundle.id === selectedBundle.id;
                  return (
                    <button
                      key={bundle.id}
                      type="button"
                      onClick={() => setSelectedBundleId(bundle.id)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        active
                          ? "border-[#0A3A66] bg-[#0A3A66] text-white"
                          : "border-[#CBD9E8] bg-[#F4F9FF] text-[#0E2F52] hover:border-[#0A3A66]"
                      }`}
                    >
                      {bundle.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#B7830B]">
                  Illustrative comparison for {selectedAddress.display}
                </p>
                <h3 className="mt-1 [font-family:var(--font-jakarta),sans-serif] text-[18px] font-bold text-[#0E2F52]">
                  {selectedBundle.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#475467]">
                  {selectedBundle.scope} &bull; {selectedBundle.vatBasis} &bull;{" "}
                  {selectedBundle.term}
                </p>

                {monthlyDiff !== null &&
                selectedBundle.bundleMonthly !== null &&
                selectedBundle.separateMonthly !== null ? (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-[12px] border border-[#CBD9E8] bg-[#F5F8FC] p-4">
                      <p className="text-[12px] font-semibold text-[#667085]">Bundle total</p>
                      <p className="mt-1 [font-family:var(--font-jakarta),sans-serif] text-[22px] font-extrabold text-[#0E2F52]">
                        £{selectedBundle.bundleMonthly}/mo
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#CBD9E8] bg-[#F5F8FC] p-4">
                      <p className="text-[12px] font-semibold text-[#667085]">
                        Same services separately
                      </p>
                      <p className="mt-1 [font-family:var(--font-jakarta),sans-serif] text-[22px] font-extrabold text-[#0E2F52]">
                        £{selectedBundle.separateMonthly}/mo
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[#F0B429] bg-[#FBEFC9]/40 p-4">
                      <p className="text-[12px] font-semibold text-[#0E2F52]">
                        Illustrative difference
                      </p>
                      <p className="mt-1 [font-family:var(--font-jakarta),sans-serif] text-[22px] font-extrabold text-[#0E2F52]">
                        £{monthlyDiff}/mo
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-[12px] border border-[#CBD9E8] bg-[#F4F9FF] p-4 text-[14px] leading-[22.4px] text-[#475467]">
                    {selectedBundle.reasonIfNotComparable}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#667085]">
                  <span>
                    Figures are illustrative only — actual availability and pricing are confirmed in
                    your quote.
                  </span>
                  <Link
                    href="/tailored-bundle-quote"
                    className="font-bold text-[#0A3A66] underline-offset-4 hover:underline"
                  >
                    Request a tailored quote &rarr;
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
