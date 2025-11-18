'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';

const Line = dynamic(() => import('react-chartjs-2').then((mod) => mod.Line), { ssr: false });

interface DiaryEntry {
  date: string;
  symptomScore: number;
  trigger: string;
  medication: string;
}

export default function DiaryChart() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [form, setForm] = useState<DiaryEntry>({ date: '', symptomScore: 5, trigger: '', medication: '' });
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    (async () => {
      const { Chart, registerables } = await import('chart.js');
      Chart.register(...registerables);
      setChartReady(true);
    })();
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('ciu-diary');
    if (stored) {
      setEntries(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ciu-diary', JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!form.date) return;
    setEntries((prev) => [...prev, form]);
    setForm({ date: '', symptomScore: 5, trigger: '', medication: '' });
  };

  const data = useMemo(
    () => ({
      labels: entries.map((entry) => entry.date),
      datasets: [
        {
          label: 'Symptom Score',
          data: entries.map((entry) => entry.symptomScore),
          fill: false,
          borderColor: '#0f6fc6',
          tension: 0.3,
        },
      ],
    }),
    [entries]
  );

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">Log a Daily Entry</h3>
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Date
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
              />
            </label>
            <label className="block text-sm font-medium">
              Symptom Score (0-10)
              <input
                type="range"
                min={0}
                max={10}
                value={form.symptomScore}
                onChange={(e) => setForm((prev) => ({ ...prev, symptomScore: Number(e.target.value) }))}
                className="w-full"
              />
              <span className="text-xs text-slate-500">Current: {form.symptomScore}</span>
            </label>
            <label className="block text-sm font-medium">
              Trigger
              <input
                type="text"
                value={form.trigger}
                onChange={(e) => setForm((prev) => ({ ...prev, trigger: e.target.value }))}
                placeholder="e.g., pressure, infection"
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
              />
            </label>
            <label className="block text-sm font-medium">
              Medication Taken
              <input
                type="text"
                value={form.medication}
                onChange={(e) => setForm((prev) => ({ ...prev, medication: e.target.value }))}
                placeholder="e.g., Cetirizine 10mg"
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2"
              />
            </label>
            <button onClick={addEntry} className="w-full bg-primary text-white py-2 rounded-lg shadow-glow">
              Save Entry
            </button>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">Daily Trend</h3>
          {entries.length > 0 && chartReady ? (
            <Line data={data} />
          ) : (
            <p className="text-sm text-slate-500">Log entries to see the chart.</p>
          )}
        </div>
      </div>
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow">
        <h4 className="text-lg font-semibold mb-3">Recent Entries</h4>
        <ul className="space-y-3">
          {entries.slice(-5).map((entry) => (
            <li key={`${entry.date}-${entry.trigger}`} className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="font-medium">{entry.date}</span>
              <span className="text-sm text-slate-500">Score: {entry.symptomScore}/10</span>
              <span className="text-sm">Trigger: {entry.trigger || '—'}</span>
              <span className="text-sm">Med: {entry.medication || '—'}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
