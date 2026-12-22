import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lumindata ATS Resume Builder',
  description: 'Create clean, ATS-friendly resumes and review job-description keyword coverage.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
