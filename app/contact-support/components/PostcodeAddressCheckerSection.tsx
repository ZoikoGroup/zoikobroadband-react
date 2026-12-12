"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";

interface AddressOption {
  id: string;
  display: string;
  postcode?: string;
}

export default function PostcodeAddressCheckerSection() {
  const [postcode, setPostcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState<AddressOption[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<"idle" | "found" | "not_listed" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = postcode.trim().toUpperCase();
    if (!cleaned) {
      setStatusKind("not_listed");
      setStatusMessage("Please enter a UK postcode — for example, SW1A 1AA.");
      setAddresses([]);
      setSelectedId("");
      return;
    }

    setLoading(true);
    setStatusMessage(null);
    setAddresses([]);
    setSelectedId("");

    try {
      const res = await fetch("/api/BritishTelecom/search-address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: cleaned }),
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        addresses?: AddressOption[];
        message?: string;
      } | null;

      if (res.ok && data?.success && Array.isArray(data.addresses) && data.addresses.length > 0) {
        setAddresses(data.addresses);
        setStatusKind("found");
      } else if (res.status === 404) {
        setStatusKind("not_listed");
        setStatusMessage(
          "We could not find premises matching that postcode. Double-check the postcode or ask our team to help locate your address.",
        );
      } else {
        setStatusKind("error");
        setStatusMessage(
          "Couldn’t check right now — a temporary issue prevented resolving addresses. Please try again shortly or continue to the full availability checker.",
        );
      }
    } catch {
      setStatusKind("error");
      setStatusMessage(
        "Couldn’t check right now — a temporary issue prevented resolving addresses. Please try again shortly.",
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedAddress = addresses.find((a) => a.id === selectedId);

  return (
    <section
      id="check-availability"
      aria-labelledby="postcode-checker-heading"
      className="scroll-mt-36 bg-white py-[72px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 [font-family:var(--font-jakarta),sans-serif] text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.12em] text-[#B7830B]">
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
            Check availability
            <span aria-hidden="true" className="h-[2px] w-[26px] rounded-[2px] bg-[#F0B429]" />
          </p>

          <h2
            id="postcode-checker-heading"
            className="mt-3 [font-family:var(--font-jakarta),sans-serif] text-[30px] font-extrabold leading-[1.15] text-[#0E2F52] sm:text-[38px] sm:leading-[43.7px]"
          >
            Enter your postcode, then choose your address
          </h2>

          <p className="mt-[10px] text-[17px] leading-[27.2px] text-[#667085]">
            We resolve your exact premises before showing a result. This is a service check &mdash;
            no account is looked up, and nothing is ordered.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[720px]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[22px] border border-[#CBD9E8] bg-white p-[26px] shadow-[0_10px_30px_0_rgba(12,42,74,0.08)]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label
                  htmlFor="availability-postcode-input"
                  className="block text-[13px] font-semibold leading-[20.8px] text-[#0E2F52]"
                >
                  Your UK postcode{" "}
                  <span className="font-normal text-[#667085]">&mdash; for example, SW1A 1AA</span>
                </label>
                <input
                  id="availability-postcode-input"
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="e.g. SW1A 1AA"
                  autoComplete="postal-code"
                  className="mt-1.5 h-[51px] w-full rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-3.5 text-[15px] text-[#0E2F52] placeholder:text-[#757575] outline-none transition-colors focus:border-[#0A3A66]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-[51px] shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#0A3A66] px-[22px] [font-family:var(--font-jakarta),sans-serif] text-[15px] font-bold leading-[20px] text-white transition-colors hover:bg-[#0E2F52] disabled:opacity-60"
              >
                {loading ? "Searching..." : "Find my address"}
              </button>
            </div>

            {statusKind === "found" && addresses.length > 0 ? (
              <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                <label
                  htmlFor="availability-address-select"
                  className="block text-[13px] font-semibold leading-[20.8px] text-[#0E2F52]"
                >
                  Choose your exact premises ({addresses.length} found)
                </label>
                <select
                  id="availability-address-select"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="mt-1.5 h-[51px] w-full rounded-[10px] border-[1.5px] border-[#CBD9E8] bg-white px-3.5 text-[14.5px] text-[#0E2F52] outline-none transition-colors focus:border-[#0A3A66]"
                >
                  <option value="">Select your address...</option>
                  {addresses.map((addr) => (
                    <option key={addr.id} value={addr.id}>
                      {addr.display}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {selectedAddress ? (
              <div
                role="status"
                className="mt-4 rounded-[14px] border border-[#CBD9E8] bg-[#F4F9FF] p-5"
              >
                <p className="[font-family:var(--font-jakarta),sans-serif] text-[15.5px] font-bold text-[#0E2F52]">
                  Premises selected: {selectedAddress.display}
                </p>
                <p className="mt-1.5 text-[14px] leading-[22px] text-[#475467]">
                  This check confirms your premises details without looking up any account or
                  placing an order. Continue to see estimated technologies and plans available at
                  this address.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/check-availability"
                    className="rounded-[10px] bg-[#F0B429] px-5 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[14px] font-bold text-[#0E2F52] transition-colors hover:bg-[#f5c042]"
                  >
                    See plans for this address
                  </Link>
                  <Link
                    href="/all-broadband-deals"
                    className="rounded-[10px] border border-[#CBD9E8] bg-white px-4 py-2.5 [font-family:var(--font-jakarta),sans-serif] text-[14px] font-bold text-[#0E2F52] transition-colors hover:bg-[#F5F8FC]"
                  >
                    Browse broadband deals
                  </Link>
                </div>
              </div>
            ) : null}

            {statusMessage ? (
              <div
                role="status"
                className="mt-4 rounded-[14px] border border-[#CBD9E8] bg-[#F5F8FC] p-4 text-[14px] leading-[22px] text-[#475467]"
              >
                <p>{statusMessage}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link
                    href="/check-availability"
                    className="font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]"
                  >
                    Open full availability checker
                  </Link>
                  <Link
                    href="/contact-us"
                    className="font-semibold text-[#0A3A66] underline decoration-[#CBD9E8] underline-offset-2 hover:decoration-[#0A3A66]"
                  >
                    Ask our team for help
                  </Link>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
