"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Ban,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Mail,
  PhoneIncoming,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import type { CallingFeatureGoalId } from "./CallingFeaturesGoalSelectorSection";

export type FeatureCategoryId =
  | "all"
  | "whos-calling"
  | "missed-calls"
  | "unwanted-calls"
  | "incoming-control";

type FeatureAvailabilityBadge = "available-some-plans" | "requires-checking";

interface CallingFeatureCardItem {
  readonly id: string;
  readonly category: Exclude<FeatureCategoryId, "all">;
  readonly categoryLabel: string;
  readonly title: string;
  readonly description: string;
  readonly availability: FeatureAvailabilityBadge;
  readonly dependencyNote: string;
  readonly moreDetail: string;
}

const CATEGORY_TABS: readonly {
  readonly id: FeatureCategoryId;
  readonly label: string;
  readonly mappedGoal: CallingFeatureGoalId;
}[] = [
  { id: "all", label: "All", mappedGoal: "all-features" },
  {
    id: "whos-calling",
    label: "Who's calling",
    mappedGoal: "know-whos-calling",
  },
  {
    id: "missed-calls",
    label: "Missed calls",
    mappedGoal: "manage-missed-calls",
  },
  {
    id: "unwanted-calls",
    label: "Unwanted calls",
    mappedGoal: "reduce-unwanted-calls",
  },
  {
    id: "incoming-control",
    label: "Incoming control",
    mappedGoal: "manage-incoming-calls",
  },
] as const;

const GOAL_TO_CATEGORY: Record<CallingFeatureGoalId, FeatureCategoryId> = {
  "all-features": "all",
  "know-whos-calling": "whos-calling",
  "manage-missed-calls": "missed-calls",
  "reduce-unwanted-calls": "unwanted-calls",
  "manage-incoming-calls": "incoming-control",
};

const CALLING_FEATURES_CATALOGUE: readonly CallingFeatureCardItem[] = [
  {
    id: "caller-display",
    category: "whos-calling",
    categoryLabel: "WHO'S CALLING",
    title: "Caller display",
    description:
      "See the caller's number before you answer, where it's presented.",
    availability: "available-some-plans",
    dependencyNote:
      "A compatible phone with a display; withheld, unknown or spoofed numbers may not show.",
    moreDetail:
      "Whether caller details appear depends on your handset, hub or adapter support, network presentation rules and whether the calling party withholds their number.",
  },
  {
    id: "last-caller-information-1471",
    category: "whos-calling",
    categoryLabel: "WHO'S CALLING",
    title: "Last caller information (1471)",
    description: "Find the number of the most recent incoming caller.",
    availability: "available-some-plans",
    dependencyNote:
      "Not a full call history; availability depends on your service.",
    moreDetail:
      "Shows only the most recent returnable or recorded call detail where supported by your digital voice plan; withheld or network-restricted numbers may not appear.",
  },
  {
    id: "voicemail",
    category: "missed-calls",
    categoryLabel: "MISSED CALLS",
    title: "Voicemail",
    description: "Let callers leave a message when you can't answer.",
    availability: "available-some-plans",
    dependencyNote:
      "Mailbox and access method depend on your plan; delivery and retention vary.",
    moreDetail:
      "Setup options, ring duration before pickup, message retention periods and retrieval steps vary by plan and are confirmed before anything is changed.",
  },
  {
    id: "ring-back-when-free",
    category: "missed-calls",
    categoryLabel: "MISSED CALLS",
    title: "Ring back when free",
    description: "Get a call back when a busy number is free, where supported.",
    availability: "requires-checking",
    dependencyNote: "Depends on service support and the number you're calling.",
    moreDetail:
      "Works only between compatible networks and lines that support callback queuing; availability across providers and digital lines is checked for your setup.",
  },
  {
    id: "reminder-alarm-call",
    category: "missed-calls",
    categoryLabel: "MISSED CALLS",
    title: "Reminder / alarm call",
    description: "Schedule a call to remind you at a set time, where offered.",
    availability: "requires-checking",
    dependencyNote: "Availability and any charges depend on your service.",
    moreDetail:
      "Not offered on every digital voice service or plan; treat this as a convenience feature rather than a safety-critical alert.",
  },
  {
    id: "anonymous-call-rejection",
    category: "unwanted-calls",
    categoryLabel: "UNWANTED CALLS",
    title: "Anonymous call rejection",
    description: "Reject some calls that withhold their number.",
    availability: "requires-checking",
    dependencyNote:
      "May block legitimate callers who withhold; a way to recover is provided.",
    moreDetail:
      "When enabled on supported plans, calls without a presented number are blocked before ringing — check carefully so genuine callers or services are not missed.",
  },
  {
    id: "call-barring",
    category: "unwanted-calls",
    categoryLabel: "UNWANTED CALLS",
    title: "Call barring",
    description: "Restrict certain outgoing or incoming call types.",
    availability: "requires-checking",
    dependencyNote:
      "Emergency calls are never barred; restrictions depend on your plan.",
    moreDetail:
      "Barring categories (such as premium-rate, international or directory calls) depend on your plan rules and are reviewed before any change is applied.",
  },
  {
    id: "do-not-disturb",
    category: "unwanted-calls",
    categoryLabel: "UNWANTED CALLS",
    title: "Do not disturb",
    description: "Silence incoming calls for a period, where supported.",
    availability: "requires-checking",
    dependencyNote: "Behaviour and exceptions depend on your service.",
    moreDetail:
      "How silenced calls route (for example to voicemail or an announcement) and whether any exceptions apply depend on your service configuration and plan.",
  },
  {
    id: "call-waiting",
    category: "incoming-control",
    categoryLabel: "INCOMING CONTROL",
    title: "Call waiting",
    description: "Get an alert to a second call while you're already talking.",
    availability: "available-some-plans",
    dependencyNote: "Device and service support required.",
    moreDetail:
      "Requires a compatible handset or line feature that signals a second incoming call and lets you hold or switch calls where supported.",
  },
  {
    id: "call-diversion-forwarding",
    category: "incoming-control",
    categoryLabel: "INCOMING CONTROL",
    title: "Call diversion / forwarding",
    description: "Send incoming calls to another number, where supported.",
    availability: "available-some-plans",
    dependencyNote:
      "Forwarded-call charges may apply; depends on plan and target.",
    moreDetail:
      "Can divert unconditionally, when busy or when unanswered, subject to target number rules, plan allowances and any call charges.",
  },
  {
    id: "withhold-your-number-141",
    category: "incoming-control",
    categoryLabel: "INCOMING CONTROL",
    title: "Withhold your number (141)",
    description: "Hide your number on outgoing calls where allowed.",
    availability: "available-some-plans",
    dependencyNote:
      "A valid diallable number is required; emergency exceptions apply.",
    moreDetail:
      "Standard prefix or setting behaviour on supported lines; certain destinations or emergency calls do not withhold identity.",
  },
  {
    id: "three-way-calling",
    category: "incoming-control",
    categoryLabel: "INCOMING CONTROL",
    title: "Three-way calling",
    description: "Add a third person to a call, where supported.",
    availability: "requires-checking",
    dependencyNote: "Device support and any charges depend on your service.",
    moreDetail:
      "Depends on handset call-control support, network capability and plan terms; call charges for each leg may apply.",
  },
] as const;

function getCategoryIcon(
  category: Exclude<FeatureCategoryId, "all">,
): React.ComponentType<{ className?: string }> {
  switch (category) {
    case "whos-calling":
      return UserCheck;
    case "missed-calls":
      return Mail;
    case "unwanted-calls":
      return Ban;
    case "incoming-control":
      return PhoneIncoming;
  }
}

interface CallingFeaturesCatalogueSectionProps {
  readonly selectedGoal?: CallingFeatureGoalId;
  readonly onSelectGoal?: (goalId: CallingFeatureGoalId) => void;
  readonly onAskAboutFeature?: (featureTitle: string) => void;
}

export default function CallingFeaturesCatalogueSection({
  selectedGoal,
  onSelectGoal,
  onAskAboutFeature,
}: CallingFeaturesCatalogueSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] =
    useState<FeatureCategoryId>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    if (selectedGoal) {
      setActiveCategory(GOAL_TO_CATEGORY[selectedGoal]);
    }
  }, [selectedGoal]);

  const handleCategoryTabClick = (
    categoryId: FeatureCategoryId,
    mappedGoal: CallingFeatureGoalId,
  ) => {
    setActiveCategory(categoryId);
    onSelectGoal?.(mappedGoal);
  };

  const toggleMoreDetail = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleCompareItem = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredFeatures = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return CALLING_FEATURES_CATALOGUE.filter((feature) => {
      const matchesCategory =
        activeCategory === "all" || feature.category === activeCategory;

      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      return (
        feature.title.toLowerCase().includes(normalizedQuery) ||
        feature.description.toLowerCase().includes(normalizedQuery) ||
        feature.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        feature.dependencyNote.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, searchQuery]);

  const comparedFeatures = useMemo(
    () =>
      CALLING_FEATURES_CATALOGUE.filter((item) => compareIds.includes(item.id)),
    [compareIds],
  );

  return (
    <section
      id="explore-features"
      aria-label="Calling features catalogue"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Search Input + Feature Count Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search features, e.g. voicemail, call waiting"
              aria-label="Search calling features"
              className="w-full bg-white text-[#0E2F52] placeholder:text-gray-400 text-xs sm:text-sm font-medium pl-10 pr-10 py-3 rounded-xl border border-gray-200/90 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-gray-400 hover:text-[#0E2F52] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="text-xs sm:text-[13px] font-bold text-[#0E2F52] shrink-0">
            {filteredFeatures.length}{" "}
            {filteredFeatures.length === 1 ? "feature" : "features"}
          </div>
        </div>

        {/* Category Filter Pill Tabs */}
        <div
          role="tablist"
          aria-label="Filter features by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryTabClick(tab.id, tab.mappedGoal)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#073763] text-white"
                    : "bg-white text-gray-600 border border-gray-200/90 hover:border-gray-300 hover:text-[#0E2F52]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Optional Comparison Strip When Items Are Selected */}
        {comparedFeatures.length > 0 && (
          <div
            role="region"
            aria-label="Selected features for comparison"
            className="mb-8 bg-white border border-gray-200/90 rounded-2xl p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Comparing {comparedFeatures.length}{" "}
                {comparedFeatures.length === 1 ? "feature" : "features"}{" "}
                <span className="font-normal text-gray-500">
                  &mdash; guide only; plan and equipment rules still apply
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-xs font-bold text-[#073763] hover:underline underline-offset-2 cursor-pointer"
              >
                Clear comparison
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {comparedFeatures.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl p-3.5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
                      {item.categoryLabel}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0E2F52] mt-0.5">
                      {item.title}
                    </div>
                    <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                      {item.dependencyNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCompareItem(item.id)}
                    className="self-start text-[11px] font-semibold text-gray-500 hover:text-[#0E2F52] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3-Column Feature Cards Grid */}
        {filteredFeatures.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFeatures.map((feature) => {
              const CategoryIcon = getCategoryIcon(feature.category);
              const isExpanded = Boolean(expandedIds[feature.id]);
              const isCompared = compareIds.includes(feature.id);

              return (
                <article
                  key={feature.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    {/* Category Eyebrow */}
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-gray-500 uppercase mb-3">
                      <CategoryIcon className="w-3.5 h-3.5 text-[#0A3A66] shrink-0" />
                      <span>{feature.categoryLabel}</span>
                    </div>

                    {/* Feature Title */}
                    <h3 className="text-base sm:text-[17px] font-extrabold text-[#0E2F52] mb-1.5 leading-snug">
                      {feature.title}
                    </h3>

                    {/* Feature Short Description */}
                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4">
                      {feature.description}
                    </p>

                    {/* Availability Status Pill */}
                    <div className="mb-4">
                      {feature.availability === "available-some-plans" ? (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#E6F4EA] text-[#1E7E34]">
                          Available on some plans
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#EEF4FA] text-[#0A3A66]">
                          Requires checking
                        </span>
                      )}
                    </div>

                    {/* Dependency & Equipment Caveat */}
                    <div className="border-t border-gray-100 pt-3.5 flex items-start gap-2 text-[11px] sm:text-xs text-gray-600 leading-relaxed">
                      <Info className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                      <span>{feature.dependencyNote}</span>
                    </div>

                    {/* Expandable Detail */}
                    {isExpanded && (
                      <p className="mt-2.5 pl-5 text-[11px] sm:text-xs text-gray-500 leading-relaxed">
                        {feature.moreDetail}
                      </p>
                    )}

                    {/* More Detail Toggle */}
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleMoreDetail(feature.id)}
                        className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#073763] hover:text-[#0E2F52] cursor-pointer"
                      >
                        <span>
                          {isExpanded ? "Less detail" : "More detail"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Card Footer: Add to Compare + Ask About This */}
                  <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isCompared}
                      onClick={() => toggleCompareItem(feature.id)}
                      className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-gray-600 hover:text-[#0E2F52] cursor-pointer"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-[4px] border flex items-center justify-center transition-colors ${
                          isCompared
                            ? "bg-[#073763] border-[#073763] text-white"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        {isCompared && (
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        )}
                      </span>
                      <span>Add to compare</span>
                    </button>

                    <a
                      href="#ask-about-a-feature"
                      onClick={() => onAskAboutFeature?.(feature.title)}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
                    >
                      <span>Ask about this</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-gray-200/90 rounded-2xl p-8 text-center">
            <p className="text-sm font-bold text-[#0E2F52] mb-1">
              No matching calling features found
            </p>
            <p className="text-xs text-gray-600 mb-4">
              Try clearing your search or switching back to All features.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryTabClick("all", "all-features");
              }}
              className="inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
