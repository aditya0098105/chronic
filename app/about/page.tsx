import ImmuneInfographic from '@/components/ImmuneInfographic';
import SectionHeader from '@/components/SectionHeader';
import Timeline from '@/components/Timeline';
import FAQAccordion from '@/components/FAQAccordion';

const timeline = [
  { phase: 'Baseline disease', duration: 'Daily', description: 'Persistent mast-cell priming maintains baseline itch.' },
  { phase: 'Trigger exposure', duration: 'Minutes', description: 'Stress, heat, or infection lowers mast-cell threshold.' },
  { phase: 'Flare onset', duration: 'Minutes', description: 'Histamine, leukotrienes, and cytokines cause wheals.' },
  { phase: 'Resolution', duration: '<24 hours', description: 'Lesions fade but inflammation primes next flare.' },
];

const faqs = [
  {
    question: 'How is CIU different from allergic urticaria?',
    answer: 'CIU recurs daily without an external allergen and typically lasts >6 weeks. Allergic urticaria resolves within 24 hours after exposure.',
  },
  {
    question: 'What are common autoimmune associations?',
    answer: 'Thyroid autoantibodies, vitiligo, and rheumatoid arthritis are enriched. Screen for thyroid dysfunction in refractory cases.',
  },
  {
    question: 'When to suspect systemic disease?',
    answer: 'If wheals last >24h, leave bruising, or are accompanied by fevers/arthralgia, evaluate for urticarial vasculitis or autoinflammatory syndromes.',
  },
];

export const metadata = {
  title: 'About CIU',
  description: 'Detailed medical overview of chronic idiopathic urticaria, including causes, triggers, and flares.',
};

export default function AboutPage() {
  return (
    <div className="space-y-24">
      <SectionHeader
        eyebrow="About CIU"
        title="Pathology grounded in mast-cell autoimmunity"
        description="CIU arises from spontaneous mast-cell activation driven by autoantibodies against the FcεRI receptor or IgE itself, creating histamine-rich flares."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4 text-lg text-slate-600 dark:text-slate-300">
          <p>
            Up to 45% of patients harbor IgG autoantibodies that cross-link FcεRI. Complement activation and neuropeptides further amplify degranulation leading to pruritus, erythema, and edema.
          </p>
          <p>
            Triggers include infections, pressure, stress, NSAIDs, and temperature changes. However, a substantial portion of flares appear idiopathic with fluctuating severity.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl">
          <ImmuneInfographic />
          <p className="text-center text-sm text-slate-500 mt-4">Infographic: Autoantibody cross-linking drives histamine release.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <SectionHeader title="Common triggers" />
          <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300">
            <li>Viral illnesses and post-infection immune activation</li>
            <li>NSAIDs and COX-1 inhibitors precipitating leukotriene release</li>
            <li>Pressure, vibration, heat, or cold exposure</li>
            <li>Stress and sleep deprivation affecting neuro-immune axis</li>
          </ul>
        </div>
        <div>
          <SectionHeader title="Timeline of a chronic flare" />
          <Timeline items={timeline} />
        </div>
      </div>

      <div>
        <SectionHeader title="Frequently asked" align="center" />
        <FAQAccordion faqs={faqs} />
      </div>
    </div>
  );
}
