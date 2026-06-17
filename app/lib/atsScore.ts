import { ResumeData } from "./types";

export interface AtsFlag {
  id: string;
  severity: "pass" | "warn" | "fail";
  label: string;
}

export interface AtsResult {
  score: number;
  flags: AtsFlag[];
}

const ACTION_VERBS = [
  "led", "built", "designed", "developed", "implemented", "created", "managed",
  "improved", "reduced", "increased", "optimized", "launched", "automated",
  "architected", "deployed", "engineered", "delivered", "drove", "spearheaded",
  "streamlined", "resolved", "achieved", "scaled", "migrated", "integrated",
  "analyzed", "established", "executed", "coordinated", "mentored",
];

const WEAK_OPENERS = [
  "responsible for", "worked on", "helped with", "assisted in", "involved in",
  "in charge of", "duties included", "tasked with",
];

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function scoreResume(data: ResumeData): AtsResult {
  const flags: AtsFlag[] = [];
  let earned = 0;
  let total = 0;

  // 1. Contact info present and reachable
  total += 10;
  const hasEmail = /\S+@\S+\.\S+/.test(data.personal.email);
  const hasPhone = data.personal.phone.trim().length >= 7;
  const hasName = data.personal.fullName.trim().length > 1;
  if (hasName && hasEmail && hasPhone) {
    earned += 10;
    flags.push({ id: "contact", severity: "pass", label: "Name, email, and phone are all present" });
  } else if (hasName && (hasEmail || hasPhone)) {
    earned += 6;
    flags.push({ id: "contact", severity: "warn", label: "Add both an email and a phone number" });
  } else {
    flags.push({ id: "contact", severity: "fail", label: "Missing name, email, or phone — ATS can't reach you" });
  }

  // 2. Summary present, reasonable length
  total += 8;
  const summaryWords = wordCount(data.summary);
  if (summaryWords >= 15 && summaryWords <= 60) {
    earned += 8;
    flags.push({ id: "summary", severity: "pass", label: "Summary length is in the ideal range" });
  } else if (summaryWords > 0) {
    earned += 4;
    flags.push({ id: "summary", severity: "warn", label: summaryWords < 15 ? "Summary is too short to add value" : "Summary is too long — keep it under 60 words" });
  } else {
    flags.push({ id: "summary", severity: "warn", label: "No summary — a 2-line summary helps keyword matching" });
  }

  // 3. Education present
  total += 8;
  const hasEducation = data.education.some((e) => e.institution.trim() && e.degree.trim());
  if (hasEducation) {
    earned += 8;
    flags.push({ id: "education", severity: "pass", label: "Education section is filled in" });
  } else {
    flags.push({ id: "education", severity: "fail", label: "Education section is empty" });
  }

  // 4. Experience or projects with real content
  total += 12;
  const allBullets = [
    ...data.experience.flatMap((e) => e.bullets),
    ...data.projects.flatMap((p) => p.bullets),
  ].filter((b) => b.trim().length > 0);
  if (allBullets.length >= 4) {
    earned += 12;
    flags.push({ id: "content", severity: "pass", label: "Enough experience/project bullets to parse meaningfully" });
  } else if (allBullets.length > 0) {
    earned += 6;
    flags.push({ id: "content", severity: "warn", label: "Add a few more bullets across experience or projects" });
  } else {
    flags.push({ id: "content", severity: "fail", label: "No experience or project bullets found" });
  }

  // 5. Action verbs at start of bullets
  total += 15;
  if (allBullets.length > 0) {
    const startsWithVerb = allBullets.filter((b) => {
      const firstWord = b.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
      return ACTION_VERBS.includes(firstWord);
    });
    const ratio = startsWithVerb.length / allBullets.length;
    if (ratio >= 0.7) {
      earned += 15;
      flags.push({ id: "verbs", severity: "pass", label: "Most bullets start with a strong action verb" });
    } else if (ratio >= 0.3) {
      earned += 8;
      flags.push({ id: "verbs", severity: "warn", label: "Start more bullets with action verbs (Built, Led, Reduced)" });
    } else {
      flags.push({ id: "verbs", severity: "fail", label: "Bullets rarely open with action verbs" });
    }
  } else {
    flags.push({ id: "verbs", severity: "warn", label: "Add bullets that start with action verbs" });
  }

  // 6. Weak phrases check
  total += 10;
  const hasWeakPhrase = allBullets.some((b) =>
    WEAK_OPENERS.some((w) => b.toLowerCase().includes(w))
  );
  if (!hasWeakPhrase && allBullets.length > 0) {
    earned += 10;
    flags.push({ id: "weak", severity: "pass", label: "No weak filler phrases like 'responsible for'" });
  } else if (hasWeakPhrase) {
    earned += 3;
    flags.push({ id: "weak", severity: "warn", label: "Replace phrases like 'responsible for' with a direct action verb" });
  } else {
    earned += 10;
  }

  // 7. Quantified impact (numbers/%/metrics in bullets)
  total += 12;
  if (allBullets.length > 0) {
    const quantified = allBullets.filter((b) => /\d/.test(b));
    const ratio = quantified.length / allBullets.length;
    if (ratio >= 0.5) {
      earned += 12;
      flags.push({ id: "metrics", severity: "pass", label: "Good use of numbers to quantify impact" });
    } else if (ratio > 0) {
      earned += 6;
      flags.push({ id: "metrics", severity: "warn", label: "Add metrics (%, time saved, scale) to more bullets" });
    } else {
      flags.push({ id: "metrics", severity: "fail", label: "No quantified results — numbers make impact concrete" });
    }
  } else {
    flags.push({ id: "metrics", severity: "warn", label: "Add metrics once you have bullets" });
  }

  // 8. Skills section populated
  total += 8;
  const hasSkills = data.skills.some((s) => s.items.trim().length > 0);
  if (hasSkills) {
    earned += 8;
    flags.push({ id: "skills", severity: "pass", label: "Skills section has keyword-rich content" });
  } else {
    flags.push({ id: "skills", severity: "fail", label: "Skills section is empty — ATS keyword matching needs this" });
  }

  // 9. Single-column, standard structure (always true by construction of this tool)
  total += 9;
  earned += 9;
  flags.push({ id: "structure", severity: "pass", label: "Single-column layout with standard section headers" });

  // 10. No special characters / emoji in name or headers (basic check)
  total += 8;
  const hasEmoji = /[\u{1F300}-\u{1FAFF}]/u.test(JSON.stringify(data));
  if (!hasEmoji) {
    earned += 8;
    flags.push({ id: "chars", severity: "pass", label: "No special characters or emoji that confuse parsers" });
  } else {
    flags.push({ id: "chars", severity: "fail", label: "Remove emoji or special characters — they break ATS parsing" });
  }

  const score = Math.round((earned / total) * 100);
  return { score, flags };
}
