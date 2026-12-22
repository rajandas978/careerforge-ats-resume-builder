# Lumindata ATS Resume Builder

An open-source, browser-based resume builder for students, freshers and experienced professionals. Create a clean, single-column resume, preview it live, print/save it as PDF, and compare its wording with a target job description.

## MVP features
- Guided resume editor with personal details, summary, skills, experience, education, projects and certifications.
- Live, text-first resume preview.
- Browser print dialog for saving a PDF.
- Downloadable blank HTML resume template.
- Basic job-description keyword coverage check.
- No account or AI API key required in this starter release.

> The keyword checker is an assistive heuristic, not a real ATS emulator or a guarantee of interview selection. Add only skills and experience you can substantiate.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Architecture

- `src/app`: Next.js App Router entry point, metadata and global styles.
- `src/components`: interactive resume editor and preview.
- `src/lib`: reusable keyword-analysis logic.
- `src/types`: shared TypeScript data contracts.
- `public/templates`: downloadable, print-friendly HTML resume template.
- `docs`: product roadmap and architecture notes.

The initial MVP is local-first: resume content is held in browser memory and is not uploaded to a server. Persistent browser storage, accounts and cloud sync are planned separately and must be opt-in.

## Roadmap
1. Resume editing, live preview and print-to-PDF export.
2. Downloadable templates and multiple resume versions.
3. More robust job-description analysis and formatting checks.
4. Optional AI-assisted summaries and achievement bullets.
5. Supabase authentication and user-controlled cloud storage after privacy and retention decisions.

## License
MIT. See [LICENSE](./LICENSE).
