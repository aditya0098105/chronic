interface TimelineItem {
  phase: string;
  description: string;
  duration: string;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal to-purple" />
      <div className="space-y-8">
        {items.map((item) => (
          <div key={item.phase} className="relative pl-6">
            <span className="absolute left-[-1.4rem] top-1 w-3 h-3 rounded-full bg-white border-4 border-teal" />
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.duration}</p>
            <h3 className="text-xl font-semibold">{item.phase}</h3>
            <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
