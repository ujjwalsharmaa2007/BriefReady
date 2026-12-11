import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'BriefReady — Stop Guessing. Start Building with Clarity.',
  description:
    'AI-powered requirement clarification platform. Transform vague client requests into clear, actionable project briefs.',
  keywords: 'project brief, requirements, AI, freelancer, clarity, client communication',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-[#080c18] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
