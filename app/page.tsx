import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import SymptomCard from '@/components/SymptomCard';

const symptoms = [
  { title: 'Itching', description: 'Pruritus that peaks in minutes and recurs daily for >6 weeks.', icon: '🌀' },
  { title: 'Wheals', description: 'Transient raised wheals lasting <24h, blanchable with pressure.', icon: '🌊' },
  { title: 'Angioedema', description: 'Deeper swelling affecting lips, eyelids, or extremities in 40% of cases.', icon: '💧' },
];

const stats = [
  { label: 'Adults affected worldwide', value: '1%', detail: 'Prevalence of CIU in general population.' },
  { label: 'Median delay to diagnosis', value: '2 yrs', detail: 'Symptom burden persists before referral.' },
  { label: 'Respond to antihistamines', value: '50%', detail: 'Require step-up therapy beyond H1 blockers.' },
];

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-white/70 dark:bg-slate-900/80 shadow-2xl border border-white/30">
        <div className="absolute inset-0 hero-spotlight opacity-60" />
        <div className="relative z-10 grid lg:grid-cols-2 gap-10 p-10">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-teal">Chronic Idiopathic Urticaria</p>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Precision insights and digital tools for CIU clinicians and patients
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Explore modern explanations, diagnostic guidance, treatment pathways, and an interactive diary to monitor triggers and outcomes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="px-6 py-3 bg-primary text-white rounded-full shadow-glow">
                Learn more
              </Link>
              <Link href="/contact" className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-full">
                Contact team
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/70 dark:bg-slate-900/70 rounded-2xl p-6 border border-white/30">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="text-4xl font-semibold text-primary">{stat.value}</p>
                <p className="text-slate-600 dark:text-slate-300">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <SectionHeader
          eyebrow="Overview"
          title="CIU distills persistent hives without an obvious allergen"
          description="Driven by mast-cell dysregulation, CIU presents with daily wheals lasting beyond six weeks and impacts quality of life."
          align="center"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {symptoms.map((symptom) => (
            <SymptomCard key={symptom.title} {...symptom} />
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <SectionHeader title="Key symptom constellation" description="Look for pruritus, wheals, and angioedema lasting >6 weeks. Evaluate autoimmune triggers and rule out anaphylaxis." />
          <ul className="space-y-3 text-slate-600 dark:text-slate-300">
            <li>✔️ Hives persisting longer than six weeks</li>
            <li>✔️ Minimal systemic involvement but profound itch</li>
            <li>✔️ Daily or near-daily recurrences responsive to antihistamines</li>
          </ul>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-100 dark:border-slate-800">
          <p className="text-sm uppercase tracking-[0.3em] text-purple mb-3">Quick summary</p>
          <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
            CIU is a clinical diagnosis of exclusion. Up to 45% demonstrate autoantibodies against FcεRI, leading to mast-cell degranulation and histamine release. Document triggers, evaluate thyroid disease, and escalate therapy following EAACI/GA²LEN guidelines.
          </p>
        </div>
      </section>
    </div>
  );
}
