const nodes = [
  { label: 'Mast Cell', x: 20, y: 50 },
  { label: 'IgE', x: 50, y: 20 },
  { label: 'Histamine', x: 80, y: 50 },
  { label: 'Endothelium', x: 50, y: 80 },
];

export default function ImmuneInfographic() {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-64">
      <defs>
        <linearGradient id="node" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f6fc6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {nodes.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r={10} fill="url(#node)" opacity={0.9} />
          <text x={node.x} y={node.y + 18} textAnchor="middle" className="text-[6px] fill-slate-800 dark:fill-white">
            {node.label}
          </text>
        </g>
      ))}
      <path d="M20 50 Q 50 10 80 50" stroke="#14b8a6" strokeWidth={2} fill="none" />
      <path d="M20 50 Q 50 90 80 50" stroke="#7c3aed" strokeWidth={2} fill="none" />
      <path d="M20 50 Q 50 50 50 80" stroke="#0f6fc6" strokeWidth={2} fill="none" />
      <path d="M50 20 Q 50 50 80 50" stroke="#e879f9" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
    </svg>
  );
}
