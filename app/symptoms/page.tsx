import SectionHeader from '@/components/SectionHeader';
import SymptomCard from '@/components/SymptomCard';
import SeverityTable from '@/components/SeverityTable';
import RiskCalculator from '@/components/RiskCalculator';

const symptoms = [
  { title: 'Dermographism', description: 'Linear wheals appearing after stroking or scratching.', icon: '✏️' },
  { title: 'Angioedema', description: 'Non-pitting swelling of lips, eyelids, hands, or feet.', icon: '💠' },
  { title: 'Burning sensation', description: 'Neuropathic discomfort preceding wheal formation.', icon: '🔥' },
  { title: 'Nighttime pruritus', description: 'Sleep disruption correlates with disease severity.', icon: '🌙' },
];

const criteria = [
  'Wheals recur most days of the week for >6 weeks.',
  'Individual lesions last <24 hours and leave no bruising.',
  'No systemic anaphylaxis or angioedema threatening airway.',
  'Basic labs (CBC, ESR, CRP, TSH) often normal but help rule out mimics.',
];

export const metadata = {
  title: 'Symptoms & Diagnosis',
  description: 'Clinical presentation, diagnostic criteria, and severity scoring for chronic idiopathic urticaria.',
};

export default function SymptomsPage() {
  return (
    <div className="space-y-20">
      <SectionHeader
        eyebrow="Clinical features"
        title="Recognize the polymorphic presentation"
        description="CIU features migratory, itchy wheals with episodic angioedema. Focus on chronicity and absence of systemic anaphylaxis."
      />

      <div className="grid md:grid-cols-4 gap-6">
        {symptoms.map((symptom) => (
          <SymptomCard key={symptom.title} {...symptom} />
        ))}
      </div>

      <section className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <SectionHeader title="Diagnostic criteria" />
          <ul className="space-y-3 text-slate-700 dark:text-slate-300">
            {criteria.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-primary">➤</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <RiskCalculator />
      </section>

      <section className="space-y-4">
        <SectionHeader title="Severity scoring table" description="Rapid overview of UAS7-inspired domains." />
        <SeverityTable />
      </section>
    </div>
  );
}
