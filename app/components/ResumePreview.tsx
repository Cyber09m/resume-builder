"use client";

import { forwardRef } from "react";
import { ResumeData } from "../lib/types";

function joinNonEmpty(parts: (string | undefined)[], sep = " | ") {
  return parts.filter((p) => p && p.trim().length > 0).join(sep);
}

const ResumePreview = forwardRef<HTMLDivElement, { data: ResumeData }>(
  ({ data }, ref) => {
    const { personal, summary, education, experience, projects, skills } = data;

    const hasAnyExperience = experience.some((e) => e.company.trim() || e.role.trim());
    const hasAnyProjects = projects.some((p) => p.name.trim());
    const hasAnySkills = skills.some((s) => s.items.trim());
    const hasAnyEducation = education.some((e) => e.institution.trim() || e.degree.trim());

    return (
      <div
        ref={ref}
        id="resume-page"
        className="resume-page w-full max-w-[680px] mx-auto px-10 py-10 text-[13px] leading-relaxed"
        style={{ minHeight: "880px" }}
      >
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-[26px] font-bold tracking-wide">
            {personal.fullName || "Your Full Name"}
          </h1>
          <p className="text-[12px] mt-1 text-[#333]">
            {joinNonEmpty([
              personal.location,
              personal.phone,
              personal.email,
              personal.linkedin,
              personal.github,
            ]) || "location | phone | email | linkedin | github"}
          </p>
        </div>

        {/* Summary */}
        {summary.trim() && (
          <section className="mb-4">
            <h2 className="text-[13px] font-bold uppercase tracking-wide border-b border-[#1a1a1a] pb-0.5 mb-1.5">
              Summary
            </h2>
            <p>{summary}</p>
          </section>
        )}

        {/* Education */}
        {hasAnyEducation && (
          <section className="mb-4">
            <h2 className="text-[13px] font-bold uppercase tracking-wide border-b border-[#1a1a1a] pb-0.5 mb-1.5">
              Education
            </h2>
            {education
              .filter((e) => e.institution.trim() || e.degree.trim())
              .map((e) => (
                <div key={e.id} className="mb-1.5">
                  <div className="flex justify-between font-semibold">
                    <span>{e.institution || "Institution"}</span>
                    <span className="font-normal text-[12px]">
                      {joinNonEmpty([e.startDate, e.endDate], " – ")}
                    </span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span>{e.degree}</span>
                    <span>{e.location}</span>
                  </div>
                  {e.detail && <div className="text-[12px]">{e.detail}</div>}
                </div>
              ))}
          </section>
        )}

        {/* Experience */}
        {hasAnyExperience && (
          <section className="mb-4">
            <h2 className="text-[13px] font-bold uppercase tracking-wide border-b border-[#1a1a1a] pb-0.5 mb-1.5">
              Experience
            </h2>
            {experience
              .filter((e) => e.company.trim() || e.role.trim())
              .map((e) => (
                <div key={e.id} className="mb-2.5">
                  <div className="flex justify-between font-semibold">
                    <span>{e.role || "Role"}{e.company ? ` — ${e.company}` : ""}</span>
                    <span className="font-normal text-[12px]">
                      {joinNonEmpty([e.startDate, e.endDate], " – ")}
                    </span>
                  </div>
                  {e.location && <div className="text-[12px] italic">{e.location}</div>}
                  <ul className="list-disc ml-4 mt-1 space-y-0.5">
                    {e.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </section>
        )}

        {/* Projects */}
        {hasAnyProjects && (
          <section className="mb-4">
            <h2 className="text-[13px] font-bold uppercase tracking-wide border-b border-[#1a1a1a] pb-0.5 mb-1.5">
              Projects
            </h2>
            {projects
              .filter((p) => p.name.trim())
              .map((p) => (
                <div key={p.id} className="mb-2.5">
                  <div className="flex justify-between font-semibold">
                    <span>
                      {p.name}
                      {p.stack ? (
                        <span className="font-normal italic"> — {p.stack}</span>
                      ) : null}
                    </span>
                    {p.link && <span className="font-normal text-[12px]">{p.link}</span>}
                  </div>
                  <ul className="list-disc ml-4 mt-1 space-y-0.5">
                    {p.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </section>
        )}

        {/* Skills */}
        {hasAnySkills && (
          <section className="mb-2">
            <h2 className="text-[13px] font-bold uppercase tracking-wide border-b border-[#1a1a1a] pb-0.5 mb-1.5">
              Skills
            </h2>
            {skills
              .filter((s) => s.items.trim())
              .map((s) => (
                <div key={s.id} className="text-[12.5px] mb-0.5">
                  <span className="font-semibold">{s.label}: </span>
                  <span>{s.items}</span>
                </div>
              ))}
          </section>
        )}
      </div>
    );
  }
);

ResumePreview.displayName = "ResumePreview";
export default ResumePreview;
