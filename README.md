# Margin — ATS Resume Builder

A free, live-preview resume builder that scores your resume against real
applicant-tracking-system (ATS) parsing rules as you type — contact
completeness, action-verb usage, quantified impact, weak-phrase detection,
keyword density, and structural compatibility — so you find out what an ATS
will flag before a recruiter ever opens the file.

**Live tool:** _add your Vercel URL here after deploying_

## Why I built this

I built my own ATS-friendly resume for placement season and spent a lot of
that time guessing at what actually gets parsed correctly versus what looks
fine to a human but breaks in a tracking system (multi-column layouts, tables,
graphics, non-standard headers). This tool makes that feedback loop visible
and immediate instead of something you find out about after rejection.

## Features

- Split-screen live preview — see the formatted resume update as you type
- Real-time ATS compatibility score (0–100) with specific, actionable flags
- One-click PDF export, ATS-safe single-column layout
- No sign-up, no backend, no data leaves your browser

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- jsPDF + html2canvas for client-side PDF export
- Deployed on Vercel's free Hobby plan

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying

This is a standard Next.js app — push to GitHub, then import the repo in
Vercel (vercel.com/new) and deploy with default settings (no environment
variables required).

## Built by

Vikas Maurya — vikas999m@gmail.com
