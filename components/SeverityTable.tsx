const rows = [
  { severity: 'Mild', wheals: '< 20 lesions/day', itch: 'Minimal, intermittent', sleep: 'No impact' },
  { severity: 'Moderate', wheals: '20-50 lesions/day', itch: 'Daily, requires meds', sleep: 'Occasional disruption' },
  { severity: 'Severe', wheals: '> 50 lesions/day', itch: 'Persistent, intense', sleep: 'Frequent disruption' },
];

export default function SeverityTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
        <thead className="bg-slate-100 dark:bg-slate-800 text-left text-sm uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3">Severity</th>
            <th className="px-4 py-3">Wheal Count</th>
            <th className="px-4 py-3">Itching</th>
            <th className="px-4 py-3">Sleep Impact</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-slate-900">
          {rows.map((row) => (
            <tr key={row.severity} className="border-b border-slate-100 dark:border-slate-800">
              <td className="px-4 py-3 font-semibold">{row.severity}</td>
              <td className="px-4 py-3">{row.wheals}</td>
              <td className="px-4 py-3">{row.itch}</td>
              <td className="px-4 py-3">{row.sleep}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
