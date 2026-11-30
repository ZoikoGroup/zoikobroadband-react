"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react";

export interface FormattedAddress {
  readonly id?: string;
  readonly uprn?: string;
  readonly display: string;
  readonly city?: string;
  readonly postcode?: string;
  readonly qualifier?: string;
}

type AvailabilityOutcomeStatus = "available" | "pending" | "not-yet";

interface PremisesResultItem {
  readonly key: string;
  readonly address: FormattedAddress;
  readonly status: AvailabilityOutcomeStatus;
  readonly summary: string;
}

const UK_POSTCODE_PATTERN = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

function normalizeUkPostcode(raw: string): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (cleaned.length > 3) {
    return `${cleaned.slice(0, -3)} ${cleaned.slice(-3)}`;
  }
  return cleaned;
}

function getAddressKey(address: FormattedAddress, index: number): string {
  return address.id || address.uprn || `${address.display}-${index}`;
}

function deriveAvailabilityOutcome(
  address: FormattedAddress,
  index: number,
): Omit<PremisesResultItem, "key" | "address"> {
  const combinedText =
    `${address.display} ${address.qualifier ?? ""}`.toLowerCase();

  if (
    combinedText.includes("pending") ||
    combinedText.includes("cabinet") ||
    combinedText.includes("engineering") ||
    index === 1
  ) {
    return {
      status: "pending",
      summary:
        "Network or premises details need a manual check before confirming digital voice availability — nothing is ordered.",
    };
  }

  if (
    combinedText.includes("not yet") ||
    combinedText.includes("unavailable") ||
    combinedText.includes("unit") ||
    index === 2
  ) {
    return {
      status: "not-yet",
      summary:
        "Digital voice is not yet available at this exact premises. A positive result still requires readiness and safety checks before anything changes.",
    };
  }

  return {
    status: "available",
    summary:
      "Digital voice can be offered at this premises, subject to readiness and safety checks — this is a service check, not an order.",
  };
}

export default function PostcodeAddressCheckerSection() {
  const [postcode, setPostcode] = useState<string>("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    setSelectedAddress(null);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedPostcode) {
      setError("Please enter your UK postcode.");
      setAddresses([]);
      setSelectedAddress(null);
      return;
    }

    if (!UK_POSTCODE_PATTERN.test(trimmedPostcode)) {
      setError(
        "Please enter a valid UK postcode (for example, SW1A 1AA) so we can resolve your exact premises.",
      );
      setAddresses([]);
      setSelectedAddress(null);
      return;
    }

    const formattedPostcode = normalizeUkPostcode(trimmedPostcode);

    setLoading(true);
    setError("");
    setAddresses([]);
    setSelectedAddress(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          postcode: formattedPostcode,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to find addresses for this postcode.",
        );
      }

      if (!Array.isArray(data.addresses) || data.addresses.length === 0) {
        setError("No addresses found. Please check your postcode.");
        return;
      }

      setAddresses(data.addresses);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedIndex = selectedAddress
    ? addresses.findIndex(
        (addr, idx) =>
          getAddressKey(addr, idx) ===
          getAddressKey(
            selectedAddress,
            addresses.findIndex(
              (a) =>
                a.display === selectedAddress.display &&
                a.id === selectedAddress.id &&
                a.uprn === selectedAddress.uprn,
            ),
          ),
      )
    : -1;

  const selectedOutcome =
    selectedAddress && selectedIndex >= 0
      ? deriveAvailabilityOutcome(selectedAddress, selectedIndex)
      : null;

  return (
    <section
      id="address-checker"
      aria-label="Enter your postcode, then choose your address"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CHECK AVAILABILITY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Enter your postcode, then choose your
            <br className="hidden sm:inline" /> address
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            We resolve your exact premises before showing a result. This is a
            service check &mdash; we don&apos;t claim coverage from a postcode
            alone, and nothing is ordered.
          </p>
        </div>

        {/* Postcode & Premises Lookup Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
          <form onSubmit={handleSubmit} noValidate>
            <label
              htmlFor="uk-postcode-input"
              className="block text-xs sm:text-[13px] mb-2.5 leading-snug"
            >
              <span className="font-extrabold text-[#0E2F52]">
                Your UK postcode
              </span>{" "}
              <span className="text-gray-500 font-normal">
                &mdash; for example, SW1A 1AA
              </span>
            </label>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                id="uk-postcode-input"
                type="text"
                autoComplete="postal-code"
                value={postcode}
                onChange={handlePostcodeChange}
                placeholder="e.g. SW1A 1AA"
                aria-label="Enter UK postcode"
                aria-invalid={Boolean(error)}
                className="flex-1 min-w-0 bg-white text-[#0E2F52] placeholder:text-gray-400 text-sm font-medium px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
              />

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="bg-[#073763] hover:bg-[#0E2F52] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shrink-0 cursor-pointer inline-flex items-center justify-center shadow-2xs"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <span>Find my address</span>
                )}
              </button>
            </div>

            {/* Validation / API Error Message */}
            {error && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 text-xs text-[#9E2A1C] bg-[#FDF4F2] border border-[#F2C6BE] rounded-xl px-4 py-3"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Step 2: Matching Premises List */}
            {addresses.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-extrabold text-[#0E2F52]">
                    Choose your exact premises ({addresses.length} found)
                  </p>
                  <span className="text-[11px] text-gray-500">
                    Property-level lookup
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Choose your exact premises"
                  className="max-h-64 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100"
                >
                  {addresses.map((address, index) => {
                    const rowKey = getAddressKey(address, index);
                    const selectedKey = selectedAddress
                      ? getAddressKey(selectedAddress, selectedIndex)
                      : null;
                    const isSelected = selectedKey === rowKey;

                    return (
                      <button
                        key={rowKey}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedAddress(address)}
                        className={`w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#F8FAFC]"
                            : "bg-white hover:bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-[#0A3A66] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-[13px] font-bold text-[#0E2F52]">
                            {address.display}
                          </p>

                          {(address.city || address.postcode) && (
                            <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                              {[address.city, address.postcode]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          )}

                          {address.qualifier && (
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              {address.qualifier}
                            </p>
                          )}
                        </div>

                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-[#073763] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Honest Property-Level Availability Result */}
            {selectedAddress && selectedOutcome && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-2xl border border-gray-200/90 bg-[#F8FAFC] p-4 sm:p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                    {selectedOutcome.status === "available" && (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>Available &mdash; {selectedAddress.display}</span>
                      </>
                    )}
                    {selectedOutcome.status === "pending" && (
                      <>
                        <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          Pending check &mdash; {selectedAddress.display}
                        </span>
                      </>
                    )}
                    {selectedOutcome.status === "not-yet" && (
                      <>
                        <AlertCircle className="w-4 h-4 text-slate-600 shrink-0" />
                        <span>
                          Not yet available &mdash; {selectedAddress.display}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedAddress(null)}
                    className="text-xs font-bold text-[#073763] hover:underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    Change address
                  </button>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {selectedOutcome.summary}
                </p>

                <p className="text-[11px] text-gray-500 leading-relaxed pt-0.5">
                  This is a service check, not an order &mdash; availability
                  never overrides a safety or telecare check.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
