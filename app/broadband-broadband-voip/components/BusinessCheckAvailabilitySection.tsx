"use client";

import React, { useState } from "react";
import { Loader2, MapPin, CheckCircle2 } from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface BusinessCheckAvailabilitySectionProps {
  onAddressSelect?: (address: FormattedAddress | null) => void;
  onAddressesFound?: (addresses: FormattedAddress[]) => void;
}

export default function BusinessCheckAvailabilitySection({
  onAddressSelect,
  onAddressesFound,
}: BusinessCheckAvailabilitySectionProps) {
  const [postcode, setPostcode] = useState("");
  const [addresses, setAddresses] = useState<FormattedAddress[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<FormattedAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSelectAddress = (address: FormattedAddress | null) => {
    setSelectedAddress(address);
    onAddressSelect?.(address);
  };

  const handleFindAddress = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedPostcode) {
      setError(
        "Enter a UK postcode (for example, SW1A 1AA) so we can look up matching addresses.",
      );
      return;
    }

    setLoading(true);
    setError("");
    setAddresses([]);
    handleSelectAddress(null);

    try {
      const response = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          postcode: trimmedPostcode,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to find addresses for this postcode.",
        );
      }

      if (!data.addresses || data.addresses.length === 0) {
        setError("No addresses found. Please check your postcode.");
        onAddressesFound?.([]);
        return;
      }

      setAddresses(data.addresses);
      onAddressesFound?.(data.addresses);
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

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPostcode(e.target.value);
    setAddresses([]);
    handleSelectAddress(null);
    setError("");
  };

  return (
    <section
      id="check-availability"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-7 bg-[#F5B82E]" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#D97706] uppercase">
              CHECK AVAILABILITY
            </span>
            <span className="h-[2px] w-7 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-[1.15]">
            Enter your postcode, then choose your address
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
            We resolve your exact premises before showing what&apos;s available.
            Until you check, the options below are an illustrative example.
            Prices exclude VAT.
          </p>
        </div>

        {/* Postcode Lookup Card */}
        <div className="max-w-2xl mx-auto bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_-6px_rgba(14,47,82,0.08)]">
          <form onSubmit={handleFindAddress}>
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1">
                <label
                  htmlFor="business-section-postcode-input"
                  className="block text-xs sm:text-[13px] text-[#0E2F52] mb-2"
                >
                  <span className="font-bold">Your UK postcode</span>{" "}
                  <span className="font-normal text-slate-400">
                    &mdash; for example, SW1A 1AA
                  </span>
                </label>

                <input
                  id="business-section-postcode-input"
                  type="text"
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder="e.g. SW1A 1AA"
                  autoComplete="postal-code"
                  className="w-full h-[46px] rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#0E2F52] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073763]/20 focus:border-[#073763] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="h-[46px] inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-6 rounded-xl transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Find address"
                )}
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-600 mt-4" role="alert">
                {error}
              </p>
            )}

            {/* Address Results */}
            {addresses.length > 0 && (
              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="text-xs sm:text-sm font-bold text-[#0E2F52] mb-3">
                  Select your address
                </p>

                <div className="max-h-64 overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100">
                  {addresses.map((address, index) => {
                    const isSelected =
                      selectedAddress?.id === address.id &&
                      selectedAddress?.uprn === address.uprn;

                    return (
                      <button
                        key={
                          address.id ||
                          address.uprn ||
                          `${address.display}-${index}`
                        }
                        type="button"
                        onClick={() => handleSelectAddress(address)}
                        className={`w-full flex items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-blue-50" : "hover:bg-slate-50"
                        }`}
                      >
                        <MapPin className="w-5 h-5 text-[#073763] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#0E2F52]">
                            {address.display}
                          </p>

                          <p className="text-xs text-slate-500 mt-1">
                            {[address.city, address.postcode]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                          {address.qualifier && (
                            <p className="text-xs text-slate-400 mt-1">
                              {address.qualifier}
                            </p>
                          )}
                        </div>

                        {isSelected && (
                          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selected Address Confirmation */}
            {selectedAddress && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-green-700 mb-1">
                      Selected address
                    </p>

                    <p className="text-sm font-semibold text-[#0E2F52]">
                      {selectedAddress.display}
                    </p>

                    <p className="text-xs text-slate-600 mt-1">
                      Premises availability and ex-VAT pricing can now be
                      confirmed for this address.
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectAddress(null)}
                      className="text-xs font-semibold text-[#073763] hover:underline mt-2 cursor-pointer"
                    >
                      Change address
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
