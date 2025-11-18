import SectionHeader from '@/components/SectionHeader';
import TabbedContent from '@/components/TabbedContent';

const drugContent = (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Second-generation antihistamines</h3>
      <p className="text-slate-600 dark:text-slate-300">Up-dose cetirizine, fexofenadine, or loratadine up to 4× standard dosing to saturate H1 receptors.</p>
    </div>
    <div>
      <h3 className="text-lg font-semibold">Omalizumab</h3>
      <p className="text-slate-600 dark:text-slate-300">Anti-IgE monoclonal antibody neutralizing free IgE and downregulating FcεRI. Onset in 2–4 weeks.</p>
    </div>
    <div>
      <h3 className="text-lg font-semibold">Cyclosporine or short steroid bursts</h3>
      <p className="text-slate-600 dark:text-slate-300">Reserved for refractory disease. Monitor renal function, blood pressure, and infection risk.</p>
    </div>
  </div>
);

const lifestyleContent = (
  <div className="space-y-3">
    <p>Adopt low-histamine diet during flares, prioritize sleep hygiene, and integrate stress-reduction practices (mindfulness, paced breathing).</p>
    <p>Track body temperature and avoid sudden thermal changes. Wear lightweight fabrics and moisturize skin barrier.</p>
  </div>
);

const avoidanceContent = (
  <div className="space-y-3">
    <p>Avoid COX-1 NSAIDs, high-dose opioids, and alcohol which can destabilize mast cells.</p>
    <p>Review medication list for ACE inhibitors that may worsen angioedema. Encourage flu vaccination to reduce infection-triggered flares.</p>
  </div>
);

export const metadata = {
  title: 'Treatment & Management',
  description: 'Evidence-based therapies, mechanisms, and lifestyle recommendations for chronic idiopathic urticaria.',
};

export default function TreatmentPage() {
  return (
    <div className="space-y-16">
      <SectionHeader
        eyebrow="Treatment"
        title="Step-wise management"
        description="Aligns with EAACI/GA²LEN/EDF guidelines—start with non-sedating antihistamines, escalate to biologics, and personalize triggers."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: 'Antihistamines',
            mechanism: 'Block H1 receptors, reducing pruritus and wheal formation.',
          },
          {
            title: 'Omalizumab',
            mechanism: 'Neutralizes IgE, downregulates FcεRI, and decreases mast-cell activation.',
          },
          {
            title: 'Short-course steroids',
            mechanism: 'Suppress cytokine release for rescue during severe flares.',
          },
        ].map((therapy) => (
          <div key={therapy.title} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow">
            <h3 className="text-xl font-semibold mb-2">{therapy.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm">{therapy.mechanism}</p>
          </div>
        ))}
      </div>

      <TabbedContent
        tabs={[
          { id: 'drugs', label: 'Drugs', content: drugContent },
          { id: 'lifestyle', label: 'Lifestyle', content: lifestyleContent },
          { id: 'avoid', label: 'Avoid triggers', content: avoidanceContent },
        ]}
      />
    </div>
  );
}
