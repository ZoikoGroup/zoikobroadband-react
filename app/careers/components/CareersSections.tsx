"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlignLeft,
  ArrowRight,
  Briefcase,
  CircleAlert,
  FileText,
  GitCommitHorizontal,
  Lock,
  MapPin,
  Phone,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

type TeamFilter =
  | "all"
  | "engineering"
  | "customer-support"
  | "operations"
  | "commercial";

interface Vacancy {
  readonly id: string;
  readonly title: string;
  readonly team: Exclude<TeamFilter, "all">;
  readonly location: string;
  readonly type: string;
  readonly summary: string;
  readonly href: string;
}

interface InfoCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CareersFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface CareersRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const REGISTER_INTEREST_HREF = "/join-the-zoiko-team";
const ADJUSTMENT_HREF = "/contact-us";

const SECTION_LINKS: readonly { label: string; href: string }[] = [
  { label: "Open roles", href: "#open-roles" },
  { label: "Register interest", href: "#register-interest" },
  { label: "Adjustments", href: "#adjustments" },
  { label: "How we hire", href: "#how-we-hire" },
  { label: "Avoid scams", href: "#avoid-scams" },
  { label: "Equal opportunities", href: "#equal-opportunities" },
] as const;

const TEAM_FILTERS: readonly { id: TeamFilter; label: string }[] = [
  { id: "all", label: "All teams" },
  { id: "engineering", label: "Engineering" },
  { id: "customer-support", label: "Customer support" },
  { id: "operations", label: "Operations" },
  { id: "commercial", label: "Commercial" },
] as const;

/**
 * Only genuine, approved vacancies belong here. Leave this list empty when
 * there are no open roles — the page shows an honest "no open roles" state.
 */
const VACANCIES: readonly Vacancy[] = [];

const ADJUSTMENT_CARDS: readonly InfoCardItem[] = [
  {
    id: "tell-us-what-helps",
    icon: UserRound,
    title: "Tell us what helps",
    description:
      "Need more time, a different format, or another adjustment to apply or interview? Let us know and we’ll do our best to accommodate.",
  },
  {
    id: "private-confidential",
    icon: Lock,
    title: "Private & confidential",
    description:
      "Adjustment requests go to the right people privately. You don’t have to share a diagnosis or medical detail — only what you’d like us to do.",
  },
  {
    id: "another-way",
    icon: Phone,
    title: "Another way to reach us",
    description:
      "Prefer not to use a form? You can contact us through our published routes to ask about adjustments — you never have to use one channel only.",
  },
] as const;

const PROCESS_CARDS: readonly InfoCardItem[] = [
  {
    id: "clear-role-detail",
    icon: FileText,
    title: "Clear role detail",
    description:
      "Each genuine vacancy sets out what the job involves and separates essential requirements from things that are merely preferred — so you can judge fit honestly.",
  },
  {
    id: "apply-securely",
    icon: GitCommitHorizontal,
    title: "Apply securely",
    description:
      "You apply through our official channel for that role. We confirm receipt — a confirmation means we’ve received your application, not that an offer is made.",
  },
  {
    id: "fair-consistent",
    icon: ShieldCheck,
    title: "Fair & consistent",
    description:
      "We assess candidates against the role’s real requirements. We don’t promise timescales we can’t keep — the vacancy or our team will tell you what to expect.",
  },
] as const;

const EQUAL_OPPORTUNITY_CARDS: readonly InfoCardItem[] = [
  {
    id: "judged-on-merit",
    icon: UsersRound,
    title: "Judged on merit",
    description:
      "We assess candidates against what the role genuinely needs, and welcome applicants of all backgrounds. Adjustments are available so the process is fair.",
  },
  {
    id: "data-handled-with-care",
    icon: Lock,
    title: "Your data, handled with care",
    description:
      "Application and any adjustment information is handled confidentially and in line with our Privacy Notice — used for recruitment, not shared where it shouldn’t be.",
  },
  {
    id: "honest-expectations",
    icon: AlignLeft,
    title: "Honest expectations",
    description:
      "We describe roles and our process plainly, without inflated promises. What a role offers is set out in the genuine vacancy, not assumed here.",
  },
] as const;

const CAREERS_FAQ_ITEMS: readonly CareersFaqItem[] = [
  {
    id: "why-no-jobs",
    question: "Why are there no jobs listed?",
    answer:
      "If no roles are shown, we simply don’t have any open right now — and we won’t invent vacancies to look busier. Register your interest and we’ll contact you through an official Zoiko channel if something suitable comes up.",
  },
  {
    id: "pay-to-apply",
    question: "Will Zoiko ever ask me to pay to apply or start?",
    answer:
      "No. Zoiko will never ask you to pay a fee to apply, buy equipment, or share bank details or ID to “secure” a role before a genuine, verified offer made through official channels. If anyone asks you to, don’t pay — contact us to verify.",
  },
  {
    id: "how-to-apply",
    question: "How do I apply, and will I hear back by a set time?",
    answer:
      "Apply through the official channel shown on the genuine vacancy. We confirm receipt, but we don’t promise a fixed response time — the vacancy or our team will tell you what to expect for that role.",
  },
  {
    id: "ask-for-adjustment",
    question: "Can I ask for an adjustment to the process?",
    answer:
      "Yes. Tell us what would help — more time, a different format, or another way to apply or interview. Requests are handled privately and you don’t need to share medical detail.",
  },
  {
    id: "application-data",
    question: "How is my application data used?",
    answer:
      "We use your details only for recruitment, handle them confidentially, and process them in line with our Privacy Notice. Registering interest simply lets us contact you if something suitable opens.",
  },
  {
    id: "is-offer-genuine",
    question: "I’ve seen a “Zoiko” job offer somewhere — is it genuine?",
    answer:
      "Be cautious of offers from unofficial email addresses or messaging apps, or that pressure you to act fast or pay. Check with us through our official contact routes before sharing anything. You can report suspected fraud to Action Fraud.",
  },
] as const;

const CAREERS_RELATED_PAGES: readonly CareersRelatedPageItem[] = [
  { title: "About Us", href: "/about-us" },
  { title: "Why Choose Zoiko", href: "/why-zoiko" },
  { title: "Contact Us", href: "/contact-us" },
  { title: "Accessibility & Inclusion", href: "/accessibility-support" },
  { title: "Privacy Notice", href: "/privacy-notice" },
  { title: "Online Safety", href: "/security-online-safety" },
] as const;

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <div className="flex items-center justify-center space-x-3 mb-3">
        <span className="h-[2px] w-8 bg-[#F59E0B]" />
        <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
          {eyebrow}
        </span>
        <span className="h-[2px] w-8 bg-[#F59E0B]" />
      </div>

      <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCardGrid({ items }: { items: readonly InfoCardItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className="bg-white border border-[#D6E2F0] rounded-2xl p-6 sm:p-7"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EAF2FB] text-[#0E2F52] flex items-center justify-center mb-5">
              <Icon className="w-4.5 h-4.5 stroke-[2]" />
            </div>
            <h3 className="text-base sm:text-[17px] font-extrabold text-[#0E2F52] leading-snug mb-2">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default function CareersSections() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTeam, setActiveTeam] = useState<TeamFilter>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>("why-no-jobs");

  const filteredVacancies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VACANCIES.filter((vacancy) => {
      const matchesTeam = activeTeam === "all" || vacancy.team === activeTeam;
      const matchesQuery =
        query === "" ||
        [vacancy.title, vacancy.location, vacancy.summary, vacancy.type]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesTeam && matchesQuery;
    });
  }, [searchQuery, activeTeam]);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveTeam("all");
  };

  return (
    <>
      <nav
        aria-label="Careers sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-24 overflow-x-auto py-4 no-scrollbar">
            {SECTION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section
        aria-label="Only genuine, verified roles"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <CircleAlert className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                Only genuine, verified roles
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We list a vacancy only when it&apos;s real and approved. We
                don&apos;t publish sample jobs, placeholder salaries, benefit
                promises or testimonials we can&apos;t evidence. If no roles are
                shown, there are none open right now &mdash; and we&apos;ll
                always tell you that honestly rather than fill the page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="open-roles"
        aria-label="Current vacancies"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="OPEN ROLES"
            title="Current vacancies"
            description="Search and filter any genuine openings. Each role shows its real detail — we don’t list anything we haven’t verified."
          />

          <div className="max-w-xl mx-auto">
            <label htmlFor="careers-role-search" className="sr-only">
              Search roles
            </label>
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="careers-role-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search roles, e.g. engineer, support, London"
                className="w-full rounded-xl border border-[#CBD8E6] bg-white pl-12 pr-5 py-4 text-sm text-[#0E2F52] placeholder:text-gray-500 focus:outline-none focus:border-[#0A3A66] focus:ring-2 focus:ring-[#0A3A66]/15 transition"
              />
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by team"
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
          >
            {TEAM_FILTERS.map((filter) => {
              const isActive = activeTeam === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTeam(filter.id)}
                  className={`rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0A3A66] border-[#0A3A66] text-white"
                      : "bg-white border-[#CBD8E6] text-[#0E2F52] hover:border-[#0A3A66]/50"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 max-w-2xl mx-auto" aria-live="polite">
            {filteredVacancies.length > 0 ? (
              <ul className="space-y-4">
                {filteredVacancies.map((vacancy) => (
                  <li
                    key={vacancy.id}
                    className="bg-white border border-[#D6E2F0] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-base font-extrabold text-[#0E2F52]">
                        {vacancy.title}
                      </h3>
                      <p className="flex items-center gap-1.5 text-xs text-gray-500">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {vacancy.location} &middot; {vacancy.type}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {vacancy.summary}
                      </p>
                    </div>
                    <Link
                      href={vacancy.href}
                      className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shrink-0"
                    >
                      View role
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="bg-white border border-[#D6E2F0] rounded-3xl px-6 py-11 sm:px-12 text-center">
                <div className="w-[72px] h-[72px] rounded-2xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-7 h-7 stroke-[1.8]" />
                </div>

                {VACANCIES.length === 0 ? (
                  <>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2F52] mb-3">
                      No open roles right now
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-md mx-auto mb-7">
                      There are no verified vacancies at the moment &mdash; and
                      we won&apos;t invent any to fill the page. Register your
                      interest and we&apos;ll get in touch through an official
                      Zoiko channel if something suitable opens.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2F52] mb-3">
                      No roles match your search
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-md mx-auto mb-7">
                      Try a different search or team &mdash; or register your
                      interest and we&apos;ll contact you if something suitable
                      opens.
                    </p>
                  </>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href={REGISTER_INTEREST_HREF}
                    className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors group"
                  >
                    <span>Register your interest</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {VACANCIES.length === 0 ? (
                    <Link
                      href="#how-we-hire"
                      className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#0E2F52] border border-[#CBD8E6] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
                    >
                      How we hire
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#0E2F52] border border-[#CBD8E6] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="register-interest"
        aria-label="Register your interest"
        className="scroll-mt-24 w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-[#0E2F52]/70 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0E2F52] flex items-center justify-center shrink-0 mt-0.5">
              <Plus className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug mb-1">
                Register your interest
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                No suitable role open? Tell us the kind of work you&apos;re
                looking for and we&apos;ll keep your details so we can contact
                you &mdash; through an official Zoiko channel &mdash; if
                something fits. Registering interest isn&apos;t a job
                application or an offer, and there&apos;s no obligation.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Link
                  href={REGISTER_INTEREST_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors group"
                >
                  <span>Register your interest</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={ADJUSTMENT_HREF}
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#0E2F52] border border-[#CBD8E6] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  Request an adjustment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="adjustments"
        aria-label="Applying with an adjustment"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="REASONABLE ADJUSTMENTS"
            title="Applying with an adjustment"
            description="We want the process to work for everyone. Ask for support privately — you don’t have to share more than you’re comfortable with."
          />
          <InfoCardGrid items={ADJUSTMENT_CARDS} />
        </div>
      </section>

      <section
        id="how-we-hire"
        aria-label="What our process looks like"
        className="scroll-mt-24 w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="HOW WE HIRE"
            title="What our process looks like"
            description="A general outline so you know what to expect. Specific steps vary by role and are set out in the actual vacancy."
          />
          <InfoCardGrid items={PROCESS_CARDS} />
        </div>
      </section>

      <section
        id="avoid-scams"
        aria-label="Beware recruitment scams"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#F2F7FD] border border-[#C9DAEE] rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#E2EDF9] text-[#0E2F52] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldAlert className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                Beware recruitment scams
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Zoiko will <strong className="text-[#0E2F52]">never</strong>{" "}
                ask you to pay a fee to apply, buy equipment, or share bank
                details or ID to &ldquo;secure&rdquo; a role before a genuine,
                verified offer through official channels. Be wary of offers from
                unofficial email addresses or messaging apps, or pressure to act
                fast. If something feels off, don&apos;t pay or share anything
                &mdash; contact us through our official routes to verify, and
                you can report suspected fraud to Action Fraud (or the police on
                101; 999 in an emergency).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="equal-opportunities"
        aria-label="An inclusive place to apply"
        className="scroll-mt-24 w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="EQUAL OPPORTUNITIES"
            title="An inclusive place to apply"
            description="We want applications from people of all backgrounds, and a process that’s fair to everyone."
          />
          <InfoCardGrid items={EQUAL_OPPORTUNITY_CARDS} />
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Careers, answered"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="HELP & ANSWERS" title="Careers, answered" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0F4470] to-[#11507F] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  No role for you yet?
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Register your interest and we&apos;ll contact you through an
                  official channel if something suitable opens. No obligation.
                </p>
                <Link
                  href={REGISTER_INTEREST_HREF}
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Register your interest</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="relative w-full aspect-[446/267] rounded-3xl overflow-hidden bg-white">
                <Image
                  src="/Images/careers/careers-team-meeting.webp"
                  alt="Team meeting around a boardroom table overlooking a city skyline"
                  fill
                  sizes="(min-width: 1024px) 446px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {CAREERS_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `careers-faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl transition-all ${
                      isOpen
                        ? "bg-white border border-[#F59E0B]/70 border-l-4 border-l-[#F5B82E] shadow-xs"
                        : "bg-white border border-gray-200/90 hover:border-gray-300"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggleFaq(item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] leading-snug">
                        {item.question}
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#0A3A66] text-white"
                            : "bg-[#EEF4FA] text-[#0A3A66]"
                        }`}
                      >
                        {isOpen ? (
                          <X className="w-3.5 h-3.5 stroke-[2.5]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-5 pt-0.5 text-xs sm:text-sm text-gray-600 leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Related pages"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="KEEP EXPLORING" title="Related pages" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAREERS_RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-semibold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Interested in a future at Zoiko?"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-6 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#0B3460] via-[#0D3D6C] to-[#114C80] text-white rounded-3xl px-6 py-14 sm:px-12 sm:py-16 overflow-hidden shadow-lg">
            <div
              className="pointer-events-none select-none hidden sm:block absolute -bottom-40 right-0 w-[380px] h-[380px] rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center max-w-xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <span className="h-[2px] w-7 bg-[#F5B82E]" />
                <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                  WORK WITH US
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Interested in a future at Zoiko?
              </h2>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
                Browse any open roles above, or register your interest so we can
                reach you &mdash; through an official channel &mdash; when
                something suitable opens. We only list genuine vacancies, and
                we&apos;ll never ask you to pay to apply.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#open-roles"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>See open roles</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={REGISTER_INTEREST_HREF}
                  className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  Register your interest
                </Link>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-300/85 max-w-sm mx-auto">
                Genuine roles only &mdash; no invented vacancies, no application
                fees, no guaranteed response time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
