"use client";

import React, { useState } from "react";
import { Loader2, MapPin, CheckCircle2 } from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface HomeDigitalPhoneAvailabilityCheckProps {
  onAddressSelect?: (address: FormattedAddress | null) => void;
  onAddressesFound?: (addresses: FormattedAddress[]) => void;
}

export default function HomeDigitalPhoneAvailabilityCheck({
  onAddressSelect,
  onAddressesFound,
}: HomeDigitalPhoneAvailabilityCheckProps) {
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
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CHECK AVAILABILITY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Enter your postcode, then choose your address
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            We resolve your exact home before claiming availability. Until you
            check, the plan below is an illustrative example. Prices include
            VAT.
          </p>
        </div>

        {/* Postcode Lookup Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs">
          <form onSubmit={handleFindAddress}>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1">
                <label
                  htmlFor="uk-postcode-input"
                  className="block text-xs sm:text-sm font-bold text-[#0E2F52] mb-2"
                >
                  Your UK postcode{" "}
                  <span className="font-normal text-gray-500">
                    &mdash; for example, SW1A 1AA
                  </span>
                </label>

                <input
                  id="uk-postcode-input"
                  type="text"
                  value={postcode}
                  onChange={handlePostcodeChange}
                  placeholder="e.g. SW1A 1AA"
                  autoComplete="postal-code"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0A3A66]/25 focus:border-[#0A3A66] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="inline-flex items-center justify-center bg-[#0A3A66] hover:bg-[#0E2F52] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shrink-0 cursor-pointer shadow-2xs"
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
              <div className="mt-5 pt-5 border-t border-gray-100">
                <p className="text-xs sm:text-sm font-bold text-[#0E2F52] mb-3">
                  Select your address
                </p>

                <div className="max-h-64 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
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
                          isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-5 h-5 text-[#0A3A66] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#0E2F52]">
                            {address.display}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {[address.city, address.postcode]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                          {address.qualifier && (
                            <p className="text-xs text-gray-400 mt-1">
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

                    <p className="text-xs text-gray-600 mt-1">
                      Availability and VAT-inclusive pricing can now be
                      confirmed for this home.
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectAddress(null)}
                      className="text-xs font-semibold text-[#0A3A66] hover:underline mt-2 cursor-pointer"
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
