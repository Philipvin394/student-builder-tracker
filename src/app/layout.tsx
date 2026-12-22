import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://student-builder-tracker.amplify.app'),
  title: 'BuilderPath · AWS Student Builder Tracker',
  description:
    'Keep your AWS Builder Center goals in view. Track daily streaks, plan weekly check-ins, and stay on pace for the 7, 14, and 21 badge student rewards.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-black font-sans text-neutral-100 antialiased">
        {children}
      </body>
    </html>
  );
}