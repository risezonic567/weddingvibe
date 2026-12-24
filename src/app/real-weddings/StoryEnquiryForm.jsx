'use client';

import { useState } from 'react';
import { site } from '@/data/site';

const input = 'mt-1 h-11 w-full rounded-md border-0 bg-white px-3 text-[#3d2b2f]';
const fields = [['name', 'Your name', 'text', 'name'], ['phone', 'Phone number', 'tel', 'tel'], ['city', 'City', 'text', 'address-level2'], ['date', 'Wedding date', 'date', 'off']];

export default function StoryEnquiryForm() {
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('Sending your enquiry…');
    try {
      // honeypot: bot ne bhara ho to bhejna nahi
      if (!data.website && process.env.NEXT_PUBLIC_API_URL) {
        const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/enquiry`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, type: 'real-weddings' }),
        });
        if (!r.ok) throw Error();
      }
      setStatus('Thank you! A wedding planner will be in touch shortly.');
      form.reset();
    } catch {
      setStatus(`We could not send that just now. Please call us at ${site.phone}.`);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map(([name, label, type, auto]) => (
        <label key={name} className="block text-sm">
          {label}
          <input name={name} type={type} autoComplete={auto} required={name === 'name' || name === 'phone'} pattern={name === 'phone' ? '[+0-9 ()\\-]{8,}' : undefined} className={input} />
        </label>
      ))}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button disabled={status.startsWith('Sending')} className="h-11 cursor-pointer rounded-md border-0 bg-[#e8c278] font-bold text-[#3d1a22] sm:col-span-2">Send enquiry</button>
      {status && <p role="status" className="sm:col-span-2">{status}</p>}
    </form>
  );
}