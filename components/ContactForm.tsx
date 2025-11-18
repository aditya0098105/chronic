'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please complete all fields.');
      return;
    }
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setStatus('Message sent successfully.');
      setForm({ name: '', email: '', message: '' });
    } else {
      const data = await res.json();
      setStatus(data.error || 'Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl space-y-4">
      <label className="block text-sm font-medium">
        Name
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-2"
          required
        />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-2"
          required
        />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent px-4 py-2"
          rows={5}
          required
        />
      </label>
      <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl shadow-glow">
        Send message
      </button>
      {status && <p className="text-sm text-center text-slate-600 dark:text-slate-300">{status}</p>}
    </form>
  );
}
