# Architecture

## Current MVP

Next.js App Router + React + TypeScript + Tailwind CSS. The editor owns an in-memory `Resume` state object. The preview renders that state as semantic, single-column HTML. PDF output uses the browser's print dialog, keeping the initial implementation dependency-light.

The job-description checker is a deterministic client-side heuristic in `src/lib/ats.ts`: it extracts frequent non-stopword terms from the job description and checks whether each term appears in the resume text. It is a prompt for review, not a validated ATS score.

## Planned boundaries

- `resume`: schema validation, versions and import/export.
- `templates`: semantic HTML templates with print styles.
- `analysis`: keyword coverage, section completeness and document checks.
- `ai-assist`: optional provider adapter; no provider key is required for core features.
- `persistence`: local export first; later an explicit Supabase adapter with user-controlled retention and deletion.

## Privacy principles

- Minimise collected data.
- Do not upload resume content without clear user action and notice.
- Never use resume content to train models by default.
- Provide export and deletion paths before introducing cloud accounts.
