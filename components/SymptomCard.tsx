import { ReactNode } from 'react';

interface SymptomCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function SymptomCard({ title, description, icon }: SymptomCardProps) {
  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-md hover:-translate-y-1 transition-transform">
      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
