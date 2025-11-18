'use client';

import { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export default function TabbedContent({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800">
      <div className="flex flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 ${
              active === tab.id ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300'
            }`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6 text-slate-700 dark:text-slate-200 space-y-3">
        {tabs.map(
          (tab) => active === tab.id && (
            <div key={tab.id} className="animate-fade">
              {tab.content}
            </div>
          )
        )}
      </div>
    </div>
  );
}
