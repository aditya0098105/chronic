import DiaryChart from '@/components/DiaryChart';
import SectionHeader from '@/components/SectionHeader';

export const metadata = {
  title: 'Patient Diary',
  description: 'Interactive symptom tracker with local storage and charting.',
};

export default function DiaryPage() {
  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Diary"
        title="Quantify flares in real time"
        description="Capture symptom scores, triggers, and medications. Entries persist locally and render a Chart.js trend."
      />
      <DiaryChart />
    </div>
  );
}
