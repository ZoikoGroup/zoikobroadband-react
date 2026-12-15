"use client";
import React, { useState } from "react";
import { Eye, EyeOff, KeyRound, UserRound, Lock } from "lucide-react";

type Tab = "profile" | "password";

export type ProfileData = {
  first_name: string;
  last_name: string;
  username: string;
  email: string;
};

type Props = {
  token: string | null;
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0B2F5B] " +
  "placeholder:text-slate-400 outline-none transition focus:border-[#1257B8] focus:ring-2 focus:ring-[#1257B8]/15";

const labelClass = "mb-1.5 block text-[13px] font-semibold text-[#0B2F5B]";

const primaryBtn =
  "inline-flex items-center justify-center rounded-xl bg-[#0B2F5B] px-7 py-3 text-sm font-semibold text-white " +
  "shadow-[0_8px_20px_-8px_rgba(11,47,91,0.6)] transition hover:bg-[#123E73] disabled:cursor-not-allowed disabled:opacity-60";

function Message({ msg }: { msg: { type: "success" | "error"; text: string } | null }) {
  if (!msg) return null;
  return (
    <p
      role="status"
      className={`rounded-xl px-4 py-3 text-sm font-medium ${
        msg.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
      }`}
    >
      {msg.text}
    </p>
  );
}

function PasswordInput({
  id,
  name,
  label,
  value,
  placeholder,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${inputClass} pr-12`}
          required
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-400 transition hover:text-[#0B2F5B]"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

/** Account settings card: edit profile + change password (same API calls as before). */
export default function EditProfile({ token, profile, setProfile }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [passwords, setPasswords] = useState({
    current_password: "",
    new_password: "",
    new_password2: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ── Submit profile ─────────────────────────────────────────────
  const submitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileMsg(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/accounts/update-profile/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          first_name: profile.first_name,
          last_name: profile.last_name,
          username: profile.username,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setProfileMsg({ type: "success", text: "Profile updated successfully." });
        // Keep the cached user (used by the header) in sync.
        try {
          const prev = JSON.parse(localStorage.getItem("user") || "{}");
          localStorage.setItem(
            "user",
            JSON.stringify({
              ...prev,
              first_name: profile.first_name,
              last_name: profile.last_name,
              username: profile.username,
            })
          );
          window.dispatchEvent(new Event("authChanged"));
        } catch {
          /* ignore cache write errors */
        }
      } else {
        const errors = Object.values(data).flat().join(" ");
        setProfileMsg({ type: "error", text: errors || "Failed to update profile." });
      }
    } catch {
      setProfileMsg({ type: "error", text: "Network error. Please try again." });
    } finally {
      setProfileLoading(false);
    }
  };

  // ── Submit password ────────────────────────────────────────────
  const submitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new_password !== passwords.new_password2) {
      setPasswordMsg({ type: "error", text: "New passwords do not match." });
      return;
    }
    setPasswordLoading(true);
    setPasswordMsg(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/accounts/change-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(passwords),
      });
      const data = await res.json();
      if (res.ok) {
        setPasswordMsg({ type: "success", text: "Password changed successfully." });
        setPasswords({ current_password: "", new_password: "", new_password2: "" });
      } else {
        const errors = Object.values(data).flat().join(" ");
        setPasswordMsg({ type: "error", text: errors || "Failed to change password." });
      }
    } catch {
      setPasswordMsg({ type: "error", text: "Network error. Please try again." });
    } finally {
      setPasswordLoading(false);
    }
  };

  const tabs: { key: Tab; label: string; icon: typeof UserRound }[] = [
    { key: "profile", label: "Personal information", icon: UserRound },
    { key: "password", label: "Change password", icon: KeyRound },
  ];

  return (
    <section
      id="account-settings"
      aria-labelledby="account-settings-heading"
      className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-18px_rgba(11,47,91,0.35)] sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="account-settings-heading" className="text-xl font-extrabold text-[#0B2F5B]">
            Account settings
          </h2>
          <p className="mt-1 text-sm text-slate-500">Update your details and keep your account secure.</p>
        </div>

        <div role="tablist" aria-label="Account settings" className="flex rounded-xl bg-slate-100 p-1">
          {tabs.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold transition ${
                  active ? "bg-white text-[#0B2F5B] shadow-sm" : "text-slate-500 hover:text-[#0B2F5B]"
                }`}
              >
                <Icon aria-hidden className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-6">
        {/* ── Profile form ── */}
        {activeTab === "profile" && (
          <form onSubmit={submitProfile} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="first_name" className={labelClass}>
                  First name
                </label>
                <input
                  id="first_name"
                  name="first_name"
                  value={profile.first_name}
                  onChange={handleProfileChange}
                  placeholder="John"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="last_name" className={labelClass}>
                  Last name
                </label>
                <input
                  id="last_name"
                  name="last_name"
                  value={profile.last_name}
                  onChange={handleProfileChange}
                  placeholder="Smith"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="username" className={labelClass}>
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  value={profile.username}
                  onChange={handleProfileChange}
                  placeholder="johnsmith"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={profile.email}
                    readOnly
                    disabled
                    aria-disabled="true"
                    title="Email address cannot be changed"
                    placeholder="john@example.com"
                    className={`${inputClass} cursor-not-allowed bg-slate-50 pr-11 text-slate-500 focus:ring-0`}
                  />
                  <Lock aria-hidden className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
                <p className="mt-1.5 text-xs text-slate-400">Email address cannot be changed.</p>
              </div>
            </div>

            <Message msg={profileMsg} />

            <button type="submit" disabled={profileLoading} className={primaryBtn}>
              {profileLoading ? "Saving…" : "Save changes"}
            </button>
          </form>
        )}

        {/* ── Password form ── */}
        {activeTab === "password" && (
          <form onSubmit={submitPassword} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2 sm:max-w-[calc(50%-10px)]">
                <PasswordInput
                  id="current_password"
                  name="current_password"
                  label="Current password"
                  value={passwords.current_password}
                  placeholder="Enter current password"
                  onChange={handlePasswordChange}
                />
              </div>
              <PasswordInput
                id="new_password"
                name="new_password"
                label="New password"
                value={passwords.new_password}
                placeholder="Enter new password"
                onChange={handlePasswordChange}
              />
              <PasswordInput
                id="new_password2"
                name="new_password2"
                label="Confirm new password"
                value={passwords.new_password2}
                placeholder="Confirm new password"
                onChange={handlePasswordChange}
              />
            </div>

            <p className="text-xs text-slate-400">
              Password must be at least 8 characters and cannot be entirely numeric.
            </p>

            <Message msg={passwordMsg} />

            <button type="submit" disabled={passwordLoading} className={primaryBtn}>
              {passwordLoading ? "Updating…" : "Update password"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
