interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ eyebrow, title, description, align = 'left' }: SectionHeaderProps) {
  return (
    <div className={`space-y-2 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : ''}`}>
      {eyebrow && <p className="text-sm uppercase tracking-[0.3em] text-teal">{eyebrow}</p>}
      <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      {description && <p className="text-slate-600 dark:text-slate-300 text-lg">{description}</p>}
    </div>
  );
}
