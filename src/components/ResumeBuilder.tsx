'use client';

import { useMemo, useState } from 'react';
import type { Resume } from '@/types/resume';
import { analyseMatch } from '@/lib/ats';

const seed: Resume = {
  fullName: 'Your Name',
  headline: 'Data Analyst | Business Intelligence',
  email: 'you@example.com',
  phone: '+91 00000 00000',
  location: 'City, Country',
  linkedin: 'linkedin.com/in/yourprofile',
  summary: 'Write a concise summary highlighting your experience, strengths and measurable impact.',
  skills: 'SQL, Tableau, Python, Data Visualisation, Stakeholder Management',
  experience: [{ id: 'exp-1', role: 'Your Job Title', company: 'Company Name', dates: '2022 – Present', bullets: 'Describe an achievement, the action you took and the measurable result.\nAdd another relevant accomplishment.' }],
  education: [{ id: 'edu-1', qualification: 'Bachelor of Technology', institution: 'University Name', year: '2018' }],
  projects: 'Project Name — Explain the problem, tools used and outcome.',
  certifications: 'Certification — Issuing organisation, Year',
};

function Field({ label, value, onChange, multiline = false }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean }) {
  return <label className="block space-y-1"><span className="text-sm font-medium text-slate-700">{label}</span>{multiline
    ? <textarea className="field min-h-24" value={value} onChange={event => onChange(event.target.value)} />
    : <input className="field" value={value} onChange={event => onChange(event.target.value)} />}</label>;
}

export default function ResumeBuilder() {
  const [resume, setResume] = useState<Resume>(seed);
  const [jobDescription, setJobDescription] = useState('');
  const [showAnalysis, setShowAnalysis] = useState(false);
  const update = (key: keyof Resume, value: string) => setResume(current => ({ ...current, [key]: value }));
  const resumeText = useMemo(() => [
    resume.fullName, resume.headline, resume.summary, resume.skills,
    resume.experience.map(item => [item.role, item.company, item.bullets].join(' ')).join(' '),
    resume.education.map(item => [item.qualification, item.institution].join(' ')).join(' '),
    resume.projects, resume.certifications,
  ].join(' '), [resume]);
  const analysis = useMemo(() => analyseMatch(resumeText, jobDescription), [resumeText, jobDescription]);

  const updateExperience = (id: string, field: 'role' | 'company' | 'dates' | 'bullets', value: string) =>
    setResume(current => ({ ...current, experience: current.experience.map(item => item.id === id ? { ...item, [field]: value } : item) }));
  const updateEducation = (id: string, field: 'qualification' | 'institution' | 'year', value: string) =>
    setResume(current => ({ ...current, education: current.education.map(item => item.id === id ? { ...item, [field]: value } : item) }));

  return <main className="min-h-screen bg-slate-50">
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div><p className="text-xs font-bold uppercase tracking-[.22em] text-blue-700">Lumindata IT Solution</p><h1 className="text-xl font-bold text-slate-900">ATS Resume Builder</h1></div>
        <div className="flex items-center gap-2"><a href="/templates/ats-resume-template.html" download className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Download blank template</a><button onClick={() => window.print()} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Export / Save PDF</button></div>
      </div>
    </header>

    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 lg:grid-cols-[minmax(0,1fr)_minmax(420px,.9fr)]">
      <section className="space-y-5 print:hidden">
        <div><h2 className="text-lg font-bold">Build your resume</h2><p className="text-sm text-slate-500">Enter your details. The preview updates as you type.</p></div>
        <div className="panel space-y-4">
          <h3 className="section-title">Personal details</h3>
          <Field label="Full name" value={resume.fullName} onChange={value => update('fullName', value)} />
          <Field label="Professional headline" value={resume.headline} onChange={value => update('headline', value)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Email" value={resume.email} onChange={value => update('email', value)} />
            <Field label="Phone" value={resume.phone} onChange={value => update('phone', value)} />
            <Field label="Location" value={resume.location} onChange={value => update('location', value)} />
            <Field label="LinkedIn" value={resume.linkedin} onChange={value => update('linkedin', value)} />
          </div>
        </div>

        <div className="panel space-y-4">
          <h3 className="section-title">Summary & skills</h3>
          <Field label="Professional summary" multiline value={resume.summary} onChange={value => update('summary', value)} />
          <Field label="Skills (comma-separated)" multiline value={resume.skills} onChange={value => update('skills', value)} />
        </div>

        <div className="panel space-y-4">
          <h3 className="section-title">Experience</h3>
          {resume.experience.map(item => <div key={item.id} className="space-y-3 border-b border-slate-100 pb-4 last:border-0">
            <Field label="Job title" value={item.role} onChange={value => updateExperience(item.id, 'role', value)} />
            <Field label="Company" value={item.company} onChange={value => updateExperience(item.id, 'company', value)} />
            <Field label="Dates" value={item.dates} onChange={value => updateExperience(item.id, 'dates', value)} />
            <Field label="Achievements (one per line)" multiline value={item.bullets} onChange={value => updateExperience(item.id, 'bullets', value)} />
          </div>)}
          <button className="text-sm font-semibold text-blue-700" onClick={() => setResume(current => ({ ...current, experience: [...current.experience, { id: `exp-${Date.now()}`, role: '', company: '', dates: '', bullets: '' }] }))}>+ Add experience</button>
        </div>

        <div className="panel space-y-4">
          <h3 className="section-title">Education, projects & certifications</h3>
          {resume.education.map(item => <div key={item.id} className="grid gap-3 sm:grid-cols-3">
            <Field label="Qualification" value={item.qualification} onChange={value => updateEducation(item.id, 'qualification', value)} />
            <Field label="Institution" value={item.institution} onChange={value => updateEducation(item.id, 'institution', value)} />
            <Field label="Year" value={item.year} onChange={value => updateEducation(item.id, 'year', value)} />
          </div>)}
          <button className="text-sm font-semibold text-blue-700" onClick={() => setResume(current => ({ ...current, education: [...current.education, { id: `edu-${Date.now()}`, qualification: '', institution: '', year: '' }] }))}>+ Add education</button>
          <Field label="Projects" multiline value={resume.projects} onChange={value => update('projects', value)} />
          <Field label="Certifications" multiline value={resume.certifications} onChange={value => update('certifications', value)} />
        </div>

        <div className="panel space-y-3">
          <h3 className="section-title">Job description match</h3>
          <p className="text-sm text-slate-500">Paste a target job description to identify terms that may be missing. This is a basic keyword check, not an ATS simulation.</p>
          <textarea className="field min-h-36" placeholder="Paste the job description here..." value={jobDescription} onChange={event => { setJobDescription(event.target.value); setShowAnalysis(true); }} />
          <button disabled={!jobDescription.trim()} onClick={() => setShowAnalysis(true)} className="rounded-lg border border-blue-700 px-4 py-2 text-sm font-semibold text-blue-700 disabled:opacity-40">Analyse keywords</button>
          {showAnalysis && jobDescription.trim() && <div className="rounded-lg bg-slate-50 p-3">
            <p className="font-semibold">Keyword coverage: {analysis.score}%</p>
            <p className="mt-2 text-xs text-slate-500">Matched: {analysis.matched.join(', ') || 'None identified'}</p>
            <p className="mt-2 text-xs text-slate-500">Consider adding only where accurate: {analysis.missing.slice(0, 15).join(', ') || 'No missing keywords identified'}</p>
          </div>}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between print:hidden"><div><h2 className="text-lg font-bold">Live preview</h2><p className="text-sm text-slate-500">Clean, single-column, text-first layout</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">ATS-friendly format</span></div>
        <article className="resume-sheet">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">{resume.fullName || 'Your Name'}</h2>
          <p className="mt-1 text-base font-semibold text-slate-700">{resume.headline}</p>
          <p className="mt-3 text-xs text-slate-600">{[resume.email, resume.phone, resume.location, resume.linkedin].filter(Boolean).join('  |  ')}</p>
          <section className="resume-section"><h3>PROFESSIONAL SUMMARY</h3><p>{resume.summary}</p></section>
          <section className="resume-section"><h3>CORE SKILLS</h3><p>{resume.skills}</p></section>
          <section className="resume-section"><h3>PROFESSIONAL EXPERIENCE</h3>{resume.experience.map(item => <div key={item.id} className="mb-3">
            <div className="flex flex-wrap justify-between gap-1"><strong>{item.role}</strong><span className="text-sm">{item.dates}</span></div>
            <p className="italic">{item.company}</p><ul className="mt-1 list-disc pl-5">{item.bullets.split('\n').filter(Boolean).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>
          </div>)}</section>
          <section className="resume-section"><h3>EDUCATION</h3>{resume.education.map(item => <p key={item.id}><strong>{item.qualification}</strong> — {item.institution} {item.year && `| ${item.year}`}</p>)}</section>
          <section className="resume-section"><h3>PROJECTS</h3><p className="whitespace-pre-line">{resume.projects}</p></section>
          <section className="resume-section"><h3>CERTIFICATIONS</h3><p className="whitespace-pre-line">{resume.certifications}</p></section>
        </article>
      </section>
    </div>
    <footer className="py-6 text-center text-xs text-slate-400 print:hidden">Lumindata IT Solution · Open-source resume builder · Information remains in browser memory in this starter version.</footer>
  </main>;
}
