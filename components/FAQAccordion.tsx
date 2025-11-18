'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden">
          <button
            className="w-full flex justify-between items-center px-4 py-3 text-left"
            onClick={() => setOpenIndex(index === openIndex ? null : index)}
          >
            <span className="font-medium">{faq.question}</span>
            <span>{openIndex === index ? '-' : '+'}</span>
          </button>
          {openIndex === index && <p className="px-4 pb-4 text-slate-600 dark:text-slate-300">{faq.answer}</p>}
        </div>
      ))}
    </div>
  );
}
