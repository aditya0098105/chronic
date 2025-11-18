import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-teal">404</p>
      <h1 className="text-4xl font-semibold">Page not on the clinical radar</h1>
      <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
        The resource you are looking for has resolved like a transient wheal. Use the navigation to return to active care pathways.
      </p>
      <Link href="/" className="px-6 py-3 rounded-full bg-primary text-white shadow-glow">
        Go back home
      </Link>
    </div>
  );
}
