import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ciu-care.example.com'),
  title: {
    default: 'Chronic Idiopathic Urticaria (CIU) Care Center',
    template: '%s | CIU Care Center',
  },
  description: 'Evidence-based education, diagnosis tools, and patient diaries for chronic idiopathic urticaria.',
  openGraph: {
    title: 'CIU Care Center',
    description: 'Comprehensive resource for chronic idiopathic urticaria patients and clinicians.',
    url: 'https://ciu-care.example.com',
    siteName: 'CIU Care Center',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CIU Care Center',
    description: 'Modern CIU education and patient empowerment portal.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${inter.variable}`}>
      <body className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <Providers>
          <div className="gradient-bg min-h-screen">
            <Navbar />
            <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-16 max-w-7xl mx-auto w-full fade-in">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
