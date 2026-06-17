"use client";

import { ResumeData, EducationItem, ExperienceItem, ProjectItem, SkillGroup } from "../lib/types";
import { Field, TextInput, TextArea, SectionHeading, GhostButton, IconButton } from "./FormFields";

let idCounter = 0;
function newId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

export default function FormPanel({
  data,
  setData,
}: {
  data: ResumeData;
  setData: (d: ResumeData) => void;
}) {
  const update = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    setData({ ...data, [key]: value });
  };

  // ---- Personal ----
  const updatePersonal = (field: keyof ResumeData["personal"], value: string) => {
    update("personal", { ...data.personal, [field]: value });
  };

  // ---- Education ----
  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    update(
      "education",
      data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };
  const addEducation = () => {
    update("education", [
      ...data.education,
      { id: newId("edu"), institution: "", degree: "", location: "", startDate: "", endDate: "", detail: "" },
    ]);
  };
  const removeEducation = (id: string) => {
    update("education", data.education.filter((e) => e.id !== id));
  };

  // ---- Experience ----
  const updateExperience = (id: string, field: keyof ExperienceItem, value: string | string[]) => {
    update(
      "experience",
      data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };
  const addExperience = () => {
    update("experience", [
      ...data.experience,
      { id: newId("exp"), company: "", role: "", location: "", startDate: "", endDate: "", bullets: [""] },
    ]);
  };
  const removeExperience = (id: string) => {
    update("experience", data.experience.filter((e) => e.id !== id));
  };
  const updateExpBullet = (expId: string, idx: number, value: string) => {
    const exp = data.experience.find((e) => e.id === expId);
    if (!exp) return;
    const bullets = [...exp.bullets];
    bullets[idx] = value;
    updateExperience(expId, "bullets", bullets);
  };
  const addExpBullet = (expId: string) => {
    const exp = data.experience.find((e) => e.id === expId);
    if (!exp) return;
    updateExperience(expId, "bullets", [...exp.bullets, ""]);
  };
  const removeExpBullet = (expId: string, idx: number) => {
    const exp = data.experience.find((e) => e.id === expId);
    if (!exp) return;
    updateExperience(expId, "bullets", exp.bullets.filter((_, i) => i !== idx));
  };

  // ---- Projects ----
  const updateProject = (id: string, field: keyof ProjectItem, value: string | string[]) => {
    update(
      "projects",
      data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };
  const addProject = () => {
    update("projects", [
      ...data.projects,
      { id: newId("proj"), name: "", stack: "", link: "", bullets: [""] },
    ]);
  };
  const removeProject = (id: string) => {
    update("projects", data.projects.filter((p) => p.id !== id));
  };
  const updateProjBullet = (projId: string, idx: number, value: string) => {
    const proj = data.projects.find((p) => p.id === projId);
    if (!proj) return;
    const bullets = [...proj.bullets];
    bullets[idx] = value;
    updateProject(projId, "bullets", bullets);
  };
  const addProjBullet = (projId: string) => {
    const proj = data.projects.find((p) => p.id === projId);
    if (!proj) return;
    updateProject(projId, "bullets", [...proj.bullets, ""]);
  };
  const removeProjBullet = (projId: string, idx: number) => {
    const proj = data.projects.find((p) => p.id === projId);
    if (!proj) return;
    updateProject(projId, "bullets", proj.bullets.filter((_, i) => i !== idx));
  };

  // ---- Skills ----
  const updateSkill = (id: string, field: keyof SkillGroup, value: string) => {
    update("skills", data.skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };
  const addSkillGroup = () => {
    update("skills", [...data.skills, { id: newId("skill"), label: "", items: "" }]);
  };
  const removeSkillGroup = (id: string) => {
    update("skills", data.skills.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Personal */}
      <section>
        <SectionHeading title="Contact" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full name">
            <TextInput value={data.personal.fullName} onChange={(v) => updatePersonal("fullName", v)} placeholder="Vikas Maurya" />
          </Field>
          <Field label="Email">
            <TextInput value={data.personal.email} onChange={(v) => updatePersonal("email", v)} placeholder="you@email.com" />
          </Field>
          <Field label="Phone">
            <TextInput value={data.personal.phone} onChange={(v) => updatePersonal("phone", v)} placeholder="+91 90000 00000" />
          </Field>
          <Field label="Location">
            <TextInput value={data.personal.location} onChange={(v) => updatePersonal("location", v)} placeholder="Greater Noida, IN" />
          </Field>
          <Field label="LinkedIn">
            <TextInput value={data.personal.linkedin} onChange={(v) => updatePersonal("linkedin", v)} placeholder="linkedin.com/in/you" />
          </Field>
          <Field label="GitHub">
            <TextInput value={data.personal.github} onChange={(v) => updatePersonal("github", v)} placeholder="github.com/you" />
          </Field>
        </div>
      </section>

      {/* Summary */}
      <section>
        <SectionHeading title="Summary" />
        <Field label="2-3 lines, written for a recruiter skimming in 6 seconds">
          <TextArea
            value={data.summary}
            onChange={(v) => update("summary", v)}
            placeholder="Final-year CS student focused on full-stack development and competitive programming, with production experience building MERN applications and ML pipelines."
            rows={3}
          />
        </Field>
      </section>

      {/* Education */}
      <section>
        <SectionHeading
          title="Education"
          action={<GhostButton onClick={addEducation}>+ Add</GhostButton>}
        />
        <div className="space-y-5">
          {data.education.map((edu) => (
            <div key={edu.id} className="space-y-2 pb-4 border-b border-dashed border-rule last:border-0">
              <div className="flex justify-end">
                {data.education.length > 1 && (
                  <IconButton onClick={() => removeEducation(edu.id)} label="Remove education entry">
                    Remove
                  </IconButton>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Institution">
                  <TextInput value={edu.institution} onChange={(v) => updateEducation(edu.id, "institution", v)} placeholder="GL Bajaj Institute of Technology" />
                </Field>
                <Field label="Degree">
                  <TextInput value={edu.degree} onChange={(v) => updateEducation(edu.id, "degree", v)} placeholder="B.Tech, Computer Science" />
                </Field>
                <Field label="Start">
                  <TextInput value={edu.startDate} onChange={(v) => updateEducation(edu.id, "startDate", v)} placeholder="2023" />
                </Field>
                <Field label="End">
                  <TextInput value={edu.endDate} onChange={(v) => updateEducation(edu.id, "endDate", v)} placeholder="2027" />
                </Field>
              </div>
              <Field label="Detail (CGPA, honors)">
                <TextInput value={edu.detail} onChange={(v) => updateEducation(edu.id, "detail", v)} placeholder="CGPA: 9.2 / 10" />
              </Field>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <SectionHeading
          title="Experience"
          action={<GhostButton onClick={addExperience}>+ Add</GhostButton>}
        />
        {data.experience.length === 0 && (
          <p className="text-[13px] text-ink-soft italic">No experience yet — add a role, or skip if you&apos;re leading with projects.</p>
        )}
        <div className="space-y-6">
          {data.experience.map((exp) => (
            <div key={exp.id} className="space-y-2 pb-5 border-b border-dashed border-rule last:border-0">
              <div className="flex justify-end">
                <IconButton onClick={() => removeExperience(exp.id)} label="Remove experience entry">
                  Remove
                </IconButton>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Company">
                  <TextInput value={exp.company} onChange={(v) => updateExperience(exp.id, "company", v)} placeholder="Company name" />
                </Field>
                <Field label="Role">
                  <TextInput value={exp.role} onChange={(v) => updateExperience(exp.id, "role", v)} placeholder="Software Engineer Intern" />
                </Field>
                <Field label="Start">
                  <TextInput value={exp.startDate} onChange={(v) => updateExperience(exp.id, "startDate", v)} placeholder="May 2025" />
                </Field>
                <Field label="End">
                  <TextInput value={exp.endDate} onChange={(v) => updateExperience(exp.id, "endDate", v)} placeholder="Jul 2025" />
                </Field>
              </div>
              <Field label="Bullets — start with an action verb, end with a measured result">
                <div className="space-y-2">
                  {exp.bullets.map((b, idx) => (
                    <div key={idx} className="flex gap-2">
                      <TextInput
                        value={b}
                        onChange={(v) => updateExpBullet(exp.id, idx, v)}
                        placeholder="Reduced API response time by 30% by adding compound indexes"
                      />
                      {exp.bullets.length > 1 && (
                        <IconButton onClick={() => removeExpBullet(exp.id, idx)} label="Remove bullet">
                          ×
                        </IconButton>
                      )}
                    </div>
                  ))}
                  <GhostButton onClick={() => addExpBullet(exp.id)}>+ Add bullet</GhostButton>
                </div>
              </Field>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <SectionHeading
          title="Projects"
          action={<GhostButton onClick={addProject}>+ Add</GhostButton>}
        />
        <div className="space-y-6">
          {data.projects.map((proj) => (
            <div key={proj.id} className="space-y-2 pb-5 border-b border-dashed border-rule last:border-0">
              <div className="flex justify-end">
                {data.projects.length > 1 && (
                  <IconButton onClick={() => removeProject(proj.id)} label="Remove project">
                    Remove
                  </IconButton>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Project name">
                  <TextInput value={proj.name} onChange={(v) => updateProject(proj.id, "name", v)} placeholder="Nexmart — MERN E-commerce" />
                </Field>
                <Field label="Stack">
                  <TextInput value={proj.stack} onChange={(v) => updateProject(proj.id, "stack", v)} placeholder="React, Node.js, MongoDB" />
                </Field>
              </div>
              <Field label="Link (optional)">
                <TextInput value={proj.link} onChange={(v) => updateProject(proj.id, "link", v)} placeholder="github.com/you/project" />
              </Field>
              <Field label="Bullets">
                <div className="space-y-2">
                  {proj.bullets.map((b, idx) => (
                    <div key={idx} className="flex gap-2">
                      <TextInput
                        value={b}
                        onChange={(v) => updateProjBullet(proj.id, idx, v)}
                        placeholder="Built a full-stack e-commerce platform with Redux Toolkit and Stripe integration"
                      />
                      {proj.bullets.length > 1 && (
                        <IconButton onClick={() => removeProjBullet(proj.id, idx)} label="Remove bullet">
                          ×
                        </IconButton>
                      )}
                    </div>
                  ))}
                  <GhostButton onClick={() => addProjBullet(proj.id)}>+ Add bullet</GhostButton>
                </div>
              </Field>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <SectionHeading
          title="Skills"
          action={<GhostButton onClick={addSkillGroup}>+ Add group</GhostButton>}
        />
        <div className="space-y-3">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex gap-2 items-start">
              <div className="w-1/3">
                <TextInput value={skill.label} onChange={(v) => updateSkill(skill.id, "label", v)} placeholder="Languages" />
              </div>
              <div className="flex-1">
                <TextInput value={skill.items} onChange={(v) => updateSkill(skill.id, "items", v)} placeholder="C++, JavaScript, Python" />
              </div>
              {data.skills.length > 1 && (
                <IconButton onClick={() => removeSkillGroup(skill.id)} label="Remove skill group">
                  ×
                </IconButton>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
