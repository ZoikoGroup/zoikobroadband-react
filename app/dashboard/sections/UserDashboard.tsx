"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Gauge,
  Headphones,
  LifeBuoy,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  PencilLine,
  Router,
  ShieldCheck,
  ShoppingCart,
  Wifi,
  Wrench,
} from "lucide-react";
import { figtree } from "@/app/fonts";
import { useCart } from "@/app/context/CartContext";
import FaultTrackingModal from "@/app/Components/FaultTrackingModal";
import EditProfile, { type ProfileData } from "./EditProfile";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

type Fault = {
  id: string;
  reference_number: string;
  issue_type: string;
  status: string;
  status_display: string;
  priority: string;
  created_at: string;
};

const CLOSED_STATUSES = ["resolved", "closed"];

const statusStyles: Record<string, string> = {
  submitted: "bg-blue-50 text-blue-700 ring-blue-200",
  assigned: "bg-violet-50 text-violet-700 ring-violet-200",
  investigating: "bg-amber-50 text-amber-700 ring-amber-200",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

const formatDate = (value?: string) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

const titleCase = (s: string) => s.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

const card =
  "rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-18px_rgba(11,47,91,0.35)]";

export default function UserDashboard() {
  const router = useRouter();
  const { cart } = useCart();

  const [ready, setReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileData>({ first_name: "", last_name: "", username: "", email: "" });
  const [memberSince, setMemberSince] = useState("");
  const [faults, setFaults] = useState<Fault[]>([]);
  const [faultsLoading, setFaultsLoading] = useState(true);
  const [faultsError, setFaultsError] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);

  // ── Read the session after mount (avoids hydration mismatch) ───
  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
    try {
      const u = JSON.parse(localStorage.getItem("user") || "{}");
      setProfile({
        first_name: u.first_name || "",
        last_name: u.last_name || "",
        username: u.username || "",
        email: u.email || "",
      });
      setMemberSince(formatDate(u.date_joined));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // ── Live profile ───────────────────────────────────────────────
  useEffect(() => {
    if (!token) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/accounts/dashboard/`, {
          headers: { Authorization: `Token ${token}` },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        setProfile({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          username: data.username || "",
          email: data.email || "",
        });
        if (data.date_joined) setMemberSince(formatDate(data.date_joined));
        try {
          const prev = JSON.parse(localStorage.getItem("user") || "{}");
          localStorage.setItem(
            "user",
            JSON.stringify({
              ...prev,
              first_name: data.first_name,
              last_name: data.last_name,
              username: data.username,
              email: data.email,
            })
          );
        } catch {
          /* ignore cache write errors */
        }
      } catch {
        /* keep cached values */
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  // ── User's fault reports ───────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    if (!token) {
      setFaultsLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/faults/my-faults/`, {
          headers: { Authorization: `Token ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error();
        if (active) setFaults(Array.isArray(data?.data) ? data.data : []);
      } catch {
        if (active) setFaultsError(true);
      } finally {
        if (active) setFaultsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [ready, token]);

  const openFaults = useMemo(() => faults.filter((f) => !CLOSED_STATUSES.includes(f.status)), [faults]);
  const resolvedFaults = faults.length - openFaults.length;
  const recentFaults = useMemo(
    () => [...faults].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, 4),
    [faults]
  );

  const plan = cart[0];
  const fullName = [profile.first_name, profile.last_name].filter(Boolean).join(" ") || profile.username || "there";
  const initials =
    ((profile.first_name?.[0] || "") + (profile.last_name?.[0] || "")).toUpperCase() ||
    (profile.username?.[0] || "Z").toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChanged"));
    toast.success("Logged out successfully!");
    router.push("/login");
  };

  const scrollToSettings = () =>
    document.getElementById("account-settings")?.scrollIntoView({ behavior: "smooth", block: "start" });

  // ── Not signed in ──────────────────────────────────────────────
  if (ready && !token) {
    return (
      <section className={`${figtree.className} flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-[#F4F7FB] px-4 py-16`}>
        <div className={`${card} w-full max-w-md p-8 text-center`}>
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B2F5B] text-[#F7BE2E]">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold text-[#0B2F5B]">Sign in to your account</h1>
          <p className="mt-2 text-sm text-slate-500">
            Log in to see your plan, fault reports and account settings.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2F5B] py-3 text-sm font-semibold text-white transition hover:bg-[#123E73]"
          >
            Log in <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const stats = [
    {
      icon: Router,
      label: "Plan in basket",
      value: plan ? plan.name : "None yet",
      hint: plan ? `£${Number(plan.price).toFixed(2)}/mo` : "Find a broadband deal",
      tone: "bg-[#E8F0FB] text-[#1257B8]",
    },
    {
      icon: AlertTriangle,
      label: "Open fault reports",
      value: faultsLoading ? "—" : String(openFaults.length),
      hint: openFaults.length ? "We're working on it" : "All clear",
      tone: "bg-amber-50 text-amber-600",
    },
    {
      icon: CheckCircle2,
      label: "Resolved faults",
      value: faultsLoading ? "—" : String(resolvedFaults),
      hint: `${faults.length} reported in total`,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: ShieldCheck,
      label: "Account status",
      value: "Active",
      hint: "Signed in securely",
      tone: "bg-[#FFF6DD] text-[#B7860B]",
    },
  ];

  const quickActions = [
    { icon: Wrench, label: "Report a fault", text: "Tell us about a problem", href: "/report-a-fault" },
    { icon: ClipboardList, label: "Track my faults", text: "See progress on reports", onClick: () => setTrackingOpen(true) },
    { icon: Wifi, label: "Check availability", text: "Plans at your address", href: "/check-my-postcode" },
    { icon: Gauge, label: "Fibre packages", text: "Compare speeds & prices", href: "/fibre-packages" },
    { icon: ShieldCheck, label: "Account security", text: "Keep your account safe", href: "/account-security" },
    { icon: Router, label: "Manage services", text: "Your broadband & lines", href: "/manage-your-services" },
  ];

  return (
    <div className={`${figtree.className} min-h-screen bg-[#F4F7FB] text-[#0B2F5B]`}>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2F5B] via-[#10446C] to-[#0B2F5B] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F7BE2E]/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#2A8FD8]/25 blur-3xl" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />

        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pb-28 pt-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:pt-14">
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F7BE2E] text-2xl font-extrabold text-[#0B2F5B] shadow-[0_10px_30px_-8px_rgba(247,190,46,0.7)] sm:h-20 sm:w-20 sm:text-3xl">
              {initials}
            </span>
            <div>
              <p className="text-sm font-medium text-white/70">{greeting()},</p>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{fullName}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-white/80">
                {profile.email && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
                    <Mail className="h-3.5 w-3.5" /> {profile.email}
                  </span>
                )}
                {memberSince && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
                    <CalendarDays className="h-3.5 w-3.5" /> Member since {memberSince}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/check-my-postcode"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F7BE2E] px-5 py-3 text-sm font-bold text-[#0B2F5B] shadow-[0_10px_24px_-10px_rgba(247,190,46,0.9)] transition hover:bg-[#FFCB45]"
            >
              <MapPin className="h-4 w-4" /> Check availability
            </Link>
            <Link
              href="/report-a-fault"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
            >
              <Wrench className="h-4 w-4" /> Report a fault
            </Link>
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-20 max-w-[1240px] space-y-6 px-4 pb-16 sm:px-8">
        {/* ── STATS ─────────────────────────────────────────── */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, label, value, hint, tone }) => (
            <li key={label} className={`${card} flex items-start gap-4 p-5 transition hover:-translate-y-0.5`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-slate-500">{label}</p>
                <p className="truncate text-xl font-extrabold text-[#0B2F5B]" title={value}>
                  {value}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{hint}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ── LEFT ────────────────────────────────────────── */}
          <div className="space-y-6 lg:col-span-2">
            {/* Plan */}
            <section aria-labelledby="plan-heading" className={`${card} overflow-hidden`}>
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h2 id="plan-heading" className="flex items-center gap-2 text-lg font-extrabold">
                  <Router className="h-5 w-5 text-[#1257B8]" /> Your broadband
                </h2>
                {plan && (
                  <span className="rounded-full bg-[#FFF6DD] px-3 py-1 text-xs font-bold text-[#B7860B]">In your basket</span>
                )}
              </div>

              {plan ? (
                <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-2xl font-extrabold">{plan.name}</p>
                    {plan.description && <p className="mt-1 text-sm text-slate-500">{plan.description}</p>}
                    <div className="mt-4 flex flex-wrap gap-2 text-[13px]">
                      {plan.speed && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F0FB] px-3 py-1 font-semibold text-[#1257B8]">
                          <Gauge className="h-3.5 w-3.5" /> {plan.speed}
                        </span>
                      )}
                      {(plan.validity || plan.variation) && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                          <CalendarDays className="h-3.5 w-3.5" /> {plan.validity || plan.variation}
                        </span>
                      )}
                    </div>
                    {plan.address?.display && (
                      <p className="mt-4 flex items-start gap-2 text-sm text-slate-600">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /> {plan.address.display}
                      </p>
                    )}
                  </div>
                  <div className="rounded-2xl bg-[#0B2F5B] p-5 text-white sm:min-w-[230px]">
                    <p className="text-xs font-medium text-white/70">Monthly price</p>
                    <p className="mt-1 text-3xl font-extrabold">
                      £{Number(plan.price).toFixed(2)}
                      <span className="text-sm font-medium text-white/70">/mo</span>
                    </p>
                    <Link
                      href="/checkout"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7BE2E] py-2.5 text-sm font-bold text-[#0B2F5B] transition hover:bg-[#FFCB45]"
                    >
                      <ShoppingCart className="h-4 w-4" /> Continue to checkout
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:text-left">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0FB] text-[#1257B8]">
                    <Wifi className="h-7 w-7" />
                  </span>
                  <div className="flex-1">
                    <p className="font-bold">No plan selected yet</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Check your address to see full fibre deals available to you.
                    </p>
                  </div>
                  <Link
                    href="/check-my-postcode"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B2F5B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123E73]"
                  >
                    Find a deal <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </section>

            {/* Fault reports */}
            <section aria-labelledby="faults-heading" className={`${card} overflow-hidden`}>
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <h2 id="faults-heading" className="flex items-center gap-2 text-lg font-extrabold">
                  <ClipboardList className="h-5 w-5 text-[#1257B8]" /> Recent fault reports
                </h2>
                {faults.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTrackingOpen(true)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#1257B8] hover:underline"
                  >
                    Track all <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              {faultsLoading ? (
                <ul className="divide-y divide-slate-100">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="flex animate-pulse items-center gap-4 px-6 py-4">
                      <span className="h-10 w-10 rounded-xl bg-slate-100" />
                      <span className="flex-1 space-y-2">
                        <span className="block h-3 w-1/3 rounded bg-slate-100" />
                        <span className="block h-3 w-1/2 rounded bg-slate-100" />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : faultsError ? (
                <p className="px-6 py-8 text-center text-sm text-slate-500">
                  We couldn&apos;t load your fault reports right now. Please try again later.
                </p>
              ) : recentFaults.length === 0 ? (
                <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <p className="font-bold">No fault reports</p>
                  <p className="text-sm text-slate-500">Everything looks good. If something&apos;s wrong, let us know.</p>
                  <Link href="/report-a-fault" className="mt-1 text-sm font-semibold text-[#1257B8] hover:underline">
                    Report a fault
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentFaults.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        onClick={() => setTrackingOpen(true)}
                        className="flex w-full items-center gap-4 px-6 py-4 text-left transition hover:bg-slate-50"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FB] text-[#1257B8]">
                          <Wrench className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{titleCase(f.issue_type || "Fault")}</span>
                          <span className="block text-xs text-slate-500">
                            {f.reference_number} · {formatDate(f.created_at)}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                            statusStyles[f.status] || statusStyles.closed
                          }`}
                        >
                          {f.status_display || titleCase(f.status)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* ── RIGHT ───────────────────────────────────────── */}
          <aside className="space-y-6">
            {/* Profile */}
            <section aria-labelledby="profile-heading" className={`${card} p-6`}>
              <h2 id="profile-heading" className="text-lg font-extrabold">
                My profile
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  { k: "Full name", v: [profile.first_name, profile.last_name].filter(Boolean).join(" ") },
                  { k: "Username", v: profile.username },
                  { k: "Email", v: profile.email },
                  { k: "Member since", v: memberSince },
                ]
                  .filter((r) => r.v)
                  .map(({ k, v }) => (
                    <div key={k} className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3">
                      <dt className="text-slate-500">{k}</dt>
                      <dd className="truncate font-semibold" title={v}>
                        {v}
                      </dd>
                    </div>
                  ))}
              </dl>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={scrollToSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2F5B] py-2.5 text-sm font-semibold text-white transition hover:bg-[#123E73]"
                >
                  <PencilLine className="h-4 w-4" /> Edit profile
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="h-4 w-4" /> Log out
                </button>
              </div>
            </section>

            {/* Help */}
            <section
              aria-labelledby="help-heading"
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2F5B] to-[#10446C] p-6 text-white"
            >
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F7BE2E]/25 blur-2xl" />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7BE2E] text-[#0B2F5B]">
                <Headphones className="h-5 w-5" />
              </span>
              <h2 id="help-heading" className="relative mt-4 text-lg font-extrabold">
                Need a hand?
              </h2>
              <p className="relative mt-1 text-sm text-white/75">Our UK-based team is here to help with anything.</p>
              <div className="relative mt-5 space-y-2">
                {[
                  { icon: LifeBuoy, label: "Help & support", href: "/get-help" },
                  { icon: MessageSquare, label: "Contact us", href: "/contact-us" },
                ].map(({ icon: Icon, label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold ring-1 ring-white/15 transition hover:bg-white/20"
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#F7BE2E]" /> {label}
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* ── QUICK ACTIONS ─────────────────────────────────── */}
        <section aria-labelledby="quick-heading">
          <h2 id="quick-heading" className="mb-4 text-lg font-extrabold">
            Quick actions
          </h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {quickActions.map(({ icon: Icon, label, text, href, onClick }) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0FB] text-[#1257B8] transition group-hover:bg-[#F7BE2E] group-hover:text-[#0B2F5B]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="mt-3 block text-sm font-bold">{label}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">{text}</span>
                </>
              );
              const cls = `${card} group flex h-full w-full flex-col items-center p-5 text-center transition hover:-translate-y-1 hover:border-[#F7BE2E]`;
              return (
                <li key={label}>
                  {href ? (
                    <Link href={href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <button type="button" onClick={onClick} className={cls}>
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── SETTINGS ──────────────────────────────────────── */}
        <EditProfile token={token} profile={profile} setProfile={setProfile} />
      </div>

      <FaultTrackingModal open={trackingOpen} onClose={() => setTrackingOpen(false)} />
    </div>
  );
}
