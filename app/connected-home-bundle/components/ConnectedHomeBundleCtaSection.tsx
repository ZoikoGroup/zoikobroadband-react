"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, MapPin } from "lucide-react";
import type { FormattedAddress } from "@/app/context/CartContext";

interface ConnectedHomeBundleCtaSectionProps {
  onAddressSelect?: (address: FormattedAddress | null) => void;
  onAddressesFound?: (addresses: FormattedAddress[]) => void;
}

export default function ConnectedHomeBundleCtaSection({
  onAddressSelect,
  onAddressesFound,
}: ConnectedHomeBundleCtaSectionProps) {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedPostcode) {
      setError("Please enter your UK postcode to check availability.");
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
      id="connected-home-availability"
      aria-label="Check the Connected Home Bundle at your address"
      className="w-full bg-white text-white font-sans antialiased overflow-x-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden px-6 py-14 sm:px-12 sm:py-16 text-center shadow-lg"
          style={{
            background:
              "linear-gradient(135deg, #072A4E 0%, #0A3A66 55%, #072544 100%)",
          }}
        >
          {/* Subtle Decorative Outline Circle on Bottom-Right */}
          <div
            className="pointer-events-none select-none absolute -bottom-24 -right-12 w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Eyebrow Tag */}
            <div className="flex items-center justify-center space-x-2.5 mb-4">
              <span className="h-[2px] w-6 bg-[#F5B82E]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                BUILD YOUR CONNECTED HOME
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.15] mb-4">
              Check the Connected
              <br />
              Home Bundle at your
              <br />
              address
            </h2>

            {/* Supporting Copy */}
            <p className="text-xs sm:text-sm md:text-[15px] text-slate-200/90 leading-relaxed mb-8 max-w-xl mx-auto">
              See what broadband and coverage can be offered where you live,
              size it to your home, and add only the devices that suit you
              &mdash; prices incl VAT, confirmed per address. We won&apos;t
              promise flawless Wi-Fi or a device benefit we can&apos;t evidence.
            </p>

            {/* Inline Postcode Input + Amber CTA Button */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-lg mx-auto mb-5"
            >
              <label
                htmlFor="connected-home-postcode-input"
                className="sr-only"
              >
                UK Postcode
              </label>
              <input
                id="connected-home-postcode-input"
                type="text"
                value={postcode}
                onChange={handlePostcodeChange}
                placeholder="e.g. SW1A 1AA"
                autoComplete="postal-code"
                className="flex-1 bg-white text-[#0E2F52] placeholder:text-gray-400 text-xs sm:text-sm font-medium text-center px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5B82E] shadow-xs"
              />

              <button
                type="submit"
                disabled={loading || !postcode.trim()}
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm cursor-pointer shrink-0 group"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <span>Check Availability</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="max-w-lg mx-auto mb-5 rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-3 text-left text-xs sm:text-sm text-red-200"
              >
                {error}
              </div>
            )}

            {/* Address Results */}
            {addresses.length > 0 && (
              <div className="max-w-lg mx-auto mb-5 bg-white text-[#0E2F52] rounded-2xl p-4 text-left shadow-md">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E2F52] mb-2.5">
                  Select your address
                </p>

                <div className="max-h-56 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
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
                        className={`w-full flex items-start gap-2.5 p-3 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-blue-50" : "hover:bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-4 h-4 text-[#0A3A66] shrink-0 mt-0.5" />

                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                            {address.display}
                          </p>

                          <p className="text-xs text-gray-500 mt-0.5">
                            {[address.city, address.postcode]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                          {address.qualifier && (
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              {address.qualifier}
                            </p>
                          )}
                        </div>

                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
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
                className="max-w-lg mx-auto mb-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-left text-[#0E2F52] shadow-md"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 mb-0.5">
                      Selected address
                    </p>

                    <p className="text-xs sm:text-sm font-semibold text-[#0E2F52]">
                      {selectedAddress.display}
                    </p>

                    <p className="text-xs text-gray-600 mt-1">
                      Connected Home Bundle options and VAT-inclusive pricing
                      can now be confirmed for this address.
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectAddress(null)}
                      className="text-xs font-semibold text-[#0A3A66] hover:underline mt-1.5 cursor-pointer"
                    >
                      Change address
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Informational Footnote */}
            <p className="text-[11px] sm:text-xs text-slate-300/80 max-w-md mx-auto leading-relaxed">
              Checking availability doesn&apos;t create an order. Options and
              prices shown before a check are illustrative and include VAT.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
