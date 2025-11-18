import ContactForm from '@/components/ContactForm';
import SectionHeader from '@/components/SectionHeader';

export const metadata = {
  title: 'Contact',
  description: 'Connect with CIU Care Center clinicians for consultations or partnership.',
};

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Contact"
        title="Need a second opinion or resources?"
        description="Send a secure message and our CIU specialist team will respond within 24 hours."
      />
      <ContactForm />
    </div>
  );
}
