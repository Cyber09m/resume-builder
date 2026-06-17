"use client";

import { useMemo, useRef, useState } from "react";
import { ResumeData } from "./lib/types";
import { scoreResume } from "./lib/atsScore";
import { exportResumeToPdf } from "./lib/exportPdf";
import FormPanel from "./components/FormPanel";
import ResumePreview from "./components/ResumePreview";
import AtsMeter from "./components/AtsMeter";

const initialData: ResumeData = {
  personal: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
  },
  summary: "",
  education: [
    { id: "edu-1", institution: "", degree: "", location: "", startDate: "", endDate: "", detail: "" },
  ],
  experience: [],
  projects: [
    { id: "proj-1", name: "", stack: "", link: "", bullets: [""] },
  ],
  skills: [
    { id: "skill-1", label: "Languages", items: "" },
    { id: "skill-2", label: "Frameworks & Tools", items: "" },
  ],
  sectionOrder: ["summary", "education", "experience", "projects", "skills"],
};

export default function Home() {
  const [data, setData] = useState<ResumeData>(initialData);
  const [exporting, setExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const atsResult = useMemo(() => scoreResume(data), [data]);

  const handleExport = async () => {
    setExporting(true);
    try {
      const fileName = data.personal.fullName
        ? `${data.personal.fullName.replace(/\s+/g, "_")}_Resume.pdf`
        : "Resume.pdf";
      await exportResumeToPdf("resume-page", fileName);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* Top bar */}
      <header className="border-b border-rule bg-paper sticky top-0 z-20">
        <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-[20px] font-semibold tracking-tight">Margin</span>
            <span className="text-[11px] font-mono text-ink-soft hidden sm:inline">
              an ATS resume builder
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-[12px] font-mono px-3 py-1.5 border border-rule rounded-[3px] text-ink-soft hover:text-ink hover:border-ink transition-colors"
            >
              Built for Digital Heroes
            </a>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="focus-ring text-[12px] font-mono px-4 py-1.5 bg-accent text-white rounded-[3px] hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {exporting ? "Preparing PDF…" : "Download PDF"}
            </button>
          </div>
        </div>
      </header>

      {/* Main split view */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr_320px] gap-6">
        {/* Form panel */}
        <div className="lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto lg:sticky lg:top-[68px] pr-1">
          <FormPanel data={data} setData={setData} />
        </div>

        {/* Live preview */}
        <div className="bg-[#efece4] rounded-[6px] py-6 px-3 flex justify-center lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto lg:sticky lg:top-[68px]">
          <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)] w-full">
            <ResumePreview ref={previewRef} data={data} />
          </div>
        </div>

        {/* ATS meter */}
        <div className="lg:sticky lg:top-[68px] lg:max-h-[calc(100vh-100px)]">
          <AtsMeter result={atsResult} />
          <p className="text-[11px] text-ink-soft mt-3 leading-relaxed font-mono">
            Scoring checks contact completeness, action verbs, quantified
            results, structure, and keyword density — the same things
            applicant tracking systems parse for before a human ever opens
            your file.
          </p>
        </div>
      </main>

      {/* Footer with required attribution */}
      <footer className="border-t border-rule bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-ink-soft font-mono">
          <span>
            Built by Vikas Maurya —{" "}
            <a href="mailto:vikas999m@gmail.com" className="text-accent hover:underline">
              vikas999m@gmail.com
            </a>
          </span>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Built for Digital Heroes
          </a>
        </div>
      </footer>
    </div>
  );
}
