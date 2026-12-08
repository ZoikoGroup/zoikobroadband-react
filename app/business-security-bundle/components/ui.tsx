import React from "react";

/** Shared layout helpers for the Business Security Bundle page. */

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
      <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C8900A] sm:text-xs">
        <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
        {eyebrow}
        <span aria-hidden className="h-[2px] w-7 bg-[#F5B82E]" />
      </p>
      <h2
        id={id}
        className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0E2F52] sm:text-[40px]"
      >
        {title}
      </h2>
      {intro && (
        <p className="mx-auto mt-4 text-sm leading-relaxed text-slate-500 sm:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  );
}

export function IconTile({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FB] text-[#0E2F52] ${className}`}
    >
      {children}
    </span>
  );
}
