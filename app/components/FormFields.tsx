"use client";

import { ReactNode } from "react";

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-wide text-ink-soft font-mono mb-1">
        {label}
      </span>
      {children}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="focus-ring w-full bg-white border border-rule rounded-[3px] px-3 py-2 text-sm text-ink placeholder:text-[#b3aea2]"
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="focus-ring w-full bg-white border border-rule rounded-[3px] px-3 py-2 text-sm text-ink placeholder:text-[#b3aea2] resize-none"
    />
  );
}

export function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-3 pb-2 border-b border-rule">
      <h2 className="font-serif text-[15px] font-semibold tracking-wide text-ink">
        {title}
      </h2>
      {action}
    </div>
  );
}

export function GhostButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="focus-ring text-[12px] font-mono text-accent hover:underline underline-offset-2"
      type="button"
    >
      {children}
    </button>
  );
}

export function IconButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      type="button"
      className="focus-ring text-ink-soft hover:text-fail transition-colors text-[12px] font-mono px-1.5 py-0.5 border border-rule rounded-[3px] hover:border-fail"
    >
      {children}
    </button>
  );
}
