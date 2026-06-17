"use client";

import { AtsResult } from "../lib/atsScore";

function scoreColor(score: number) {
  if (score >= 80) return "var(--pass)";
  if (score >= 55) return "var(--warn)";
  return "var(--fail)";
}

function scoreLabel(score: number) {
  if (score >= 80) return "Reads clean";
  if (score >= 55) return "Needs work";
  return "Will get filtered";
}

export default function AtsMeter({ result }: { result: AtsResult }) {
  const { score, flags } = result;
  const color = scoreColor(score);
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white border border-rule rounded-[4px] p-4">
      <div className="flex items-center gap-4">
        <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
          <circle
            cx="42"
            cy="42"
            r="36"
            fill="none"
            stroke="var(--rule)"
            strokeWidth="6"
          />
          <circle
            cx="42"
            cy="42"
            r="36"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 42 42)"
            style={{ transition: "stroke-dashoffset 0.4s ease" }}
          />
          <text
            x="42"
            y="40"
            textAnchor="middle"
            className="font-mono"
            fontSize="20"
            fontWeight="600"
            fill="var(--ink)"
          >
            {score}
          </text>
          <text
            x="42"
            y="54"
            textAnchor="middle"
            className="font-mono"
            fontSize="8"
            fill="var(--ink-soft)"
          >
            / 100
          </text>
        </svg>
        <div>
          <p className="text-[11px] uppercase tracking-wide font-mono text-ink-soft">
            ATS compatibility
          </p>
          <p className="font-serif text-[17px] font-semibold" style={{ color }}>
            {scoreLabel(score)}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
        {flags.map((flag) => (
          <div key={flag.id} className="flex items-start gap-2 text-[12px]">
            <span
              className="mt-[3px] inline-block w-[7px] h-[7px] rounded-full shrink-0"
              style={{
                background:
                  flag.severity === "pass"
                    ? "var(--pass)"
                    : flag.severity === "warn"
                    ? "var(--warn)"
                    : "var(--fail)",
              }}
            />
            <span className="text-ink-soft leading-snug">{flag.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
