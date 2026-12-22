export type Experience = { id: string; role: string; company: string; dates: string; bullets: string };
export type Education = { id: string; qualification: string; institution: string; year: string };
export type Resume = {
  fullName: string; headline: string; email: string; phone: string; location: string; linkedin: string;
  summary: string; skills: string; experience: Experience[]; education: Education[];
  projects: string; certifications: string;
};
