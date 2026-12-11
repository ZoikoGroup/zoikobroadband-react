import React from "react";
import type { LucideIcon } from "lucide-react";

/** Shared layout helpers for the Check Broadband Availability page. */

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1152px] px-4 sm:px-6 xl:px-0 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] sm:text-xs ${
        light ? "text-[#F5B82E]" : "text-[#C8900A]"
      }`}
    >
      <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
      {children}
      <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0E2F52] sm:text-[40px]"
      >
        {title}
      </h2>
      {intro && (
        <p className="mx-auto mt-4 max-w-[600px] text-sm leading-relaxed text-slate-500 sm:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  );
}

export type InfoCardItem = {
  icon: LucideIcon;
  title: string;
  body: React.ReactNode;
  /** Tailwind classes for the icon tile; defaults to the light-blue tile. */
  tile?: string;
};

export function InfoCardGrid({ items }: { items: InfoCardItem[] }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, body, tile = "bg-[#E8F1FB] text-[#0E2F52]" }) => (
        <li
          key={title}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(14,47,82,0.06)]"
        >
          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tile}`}>
            <Icon aria-hidden className="h-5 w-5" />
          </span>
          <h3 className="mt-5 text-base font-bold text-[#0E2F52]">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
        </li>
      ))}
    </ul>
  );
}
