import Link from 'next/link';

const footerLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Accessibility', href: '#' },
  { label: 'Clinical Guidelines', href: '#' },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-r from-primary/20 via-teal/20 to-purple/20 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xl font-semibold">CIU Care Center</p>
            <p className="text-sm text-slate-700 dark:text-slate-200 max-w-xl animate-pulse">
              Empowering clinicians and patients with evidence-based education, actionable monitoring tools, and modern communication.
            </p>
          </div>
          <div className="flex gap-4 text-sm">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-purple">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          © {new Date().getFullYear()} CIU Care Center. Animated with ❤️ for chronic urticaria patients.
        </p>
      </div>
    </footer>
  );
}
