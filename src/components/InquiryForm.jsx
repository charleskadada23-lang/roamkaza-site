import { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function InquiryForm({ activityName = '', compact = false }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    activity_name: activityName,
    travel_date: '',
    party_size: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email and message.');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '6ca425dd-975c-4502-a83a-54257f61373c',
          subject: 'New Roamkaza Travel Inquiry',
          ...form,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Submission failed');
      setStatus('success');
   
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again or WhatsApp us.');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-[#0F2C2E] text-[#FAF9F6] rounded-sm p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-[#E6B34B] mb-4" />
        <h3 className="font-heading text-2xl mb-2">Inquiry received</h3>
        <p className="text-[#FAF9F6]/75 text-sm">
          Thank you, {form.name.split(' ')[0]}. Martin or Grace will reply to you directly, usually within a few hours.
        </p>
        <button
          onClick={() => { setStatus('idle'); setForm((f) => ({ ...f, message: '' })); }}
          className="mt-6 text-sm text-[#E6B34B] hover:underline"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-[#FAF9F6] border border-[#0F2C2E]/10 rounded-sm p-6 md:p-8 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full name *">
          <input
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="rk-input"
            placeholder="Your name"
          />
        </Field>
        <Field label="Email *">
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="rk-input"
            placeholder="you@email.com"
          />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Phone / WhatsApp">
          <input
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="rk-input"
            placeholder="+263..."
          />
        </Field>
        {!compact && (
          <Field label="Experience of interest">
            <input
              value={form.activity_name}
              onChange={(e) => update('activity_name', e.target.value)}
              className="rk-input"
              placeholder="e.g. Devil's Pool, Chobe Safari..."
            />
          </Field>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Preferred date">
          <input
            type="date"
            value={form.travel_date}
            onChange={(e) => update('travel_date', e.target.value)}
            className="rk-input"
          />
        </Field>
        <Field label="Party size">
          <input
            type="number"
            min="1"
            value={form.party_size}
            onChange={(e) => update('party_size', e.target.value)}
            className="rk-input"
            placeholder="2"
          />
        </Field>
      </div>
      <Field label="Message *">
        <textarea
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          rows={compact ? 3 : 4}
          className="rk-input resize-none"
          placeholder="Tell us what you're dreaming of..."
        />
      </Field>

      {error && <p className="text-sm text-[#A65D2E]">{error}</p>}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#A65D2E] text-[#FAF9F6] font-semibold rounded-sm hover:bg-[#0F2C2E] transition-colors disabled:opacity-60"
      >
        {status === 'loading' ? (
          <><Loader2 size={18} className="animate-spin" /> Sending...</>
        ) : (
          <>Send Inquiry <Send size={16} /></>
        )}
      </button>
      <p className="text-xs text-[#0F2C2E]/50 text-center">
        Your inquiry goes straight to Martin & Grace. No call centres.
      </p>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.15em] text-[#0F2C2E]/60 mb-1.5 font-semibold">{label}</span>
      {children}
    </label>
  );
}
