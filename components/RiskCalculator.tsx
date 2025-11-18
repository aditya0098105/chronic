'use client';

import { useMemo, useState } from 'react';

export default function RiskCalculator() {
  const [itchScore, setItchScore] = useState(2);
  const [flareFrequency, setFlareFrequency] = useState(3);
  const [angioedema, setAngioedema] = useState(false);

  const risk = useMemo(() => {
    let score = itchScore + flareFrequency;
    if (angioedema) score += 2;
    if (score >= 8) return { label: 'High risk of uncontrolled disease', color: 'text-red-500' };
    if (score >= 5) return { label: 'Moderate risk, consider step-up therapy', color: 'text-amber-500' };
    return { label: 'Low risk, maintain current regimen', color: 'text-emerald-500' };
  }, [itchScore, flareFrequency, angioedema]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md p-6 space-y-4">
      <h3 className="text-xl font-semibold">Auto Risk Calculator</h3>
      <div className="space-y-3">
        <label className="block text-sm font-medium">
          Itch intensity (0-5)
          <input
            type="range"
            min={0}
            max={5}
            value={itchScore}
            onChange={(e) => setItchScore(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-slate-500">Score: {itchScore}</span>
        </label>
        <label className="block text-sm font-medium">
          Flares per week (0-5)
          <input
            type="range"
            min={0}
            max={5}
            value={flareFrequency}
            onChange={(e) => setFlareFrequency(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-slate-500">Score: {flareFrequency}</span>
        </label>
        <label className="inline-flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={angioedema} onChange={(e) => setAngioedema(e.target.checked)} />
          Angioedema present
        </label>
      </div>
      <p className={`text-lg font-semibold ${risk.color}`}>{risk.label}</p>
    </div>
  );
}
