'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FormData = {
  name: string;
  email: string;
  phone: string;
  category: string;
  date: string;
  message: string;
};

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  category: '',
  date: '',
  message: '',
};

const categories = [
  'Hochzeit',
  'Business / Corporate',
  'Schwangerschaft',
  'Baby & Familie',
  'Produkte',
  'Events',
  'Sonstiges',
];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    // Placeholder: replace with actual API route or form service
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'var(--color-cream)',
    padding: '0.875rem 1.125rem',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    borderRadius: '1px',
  };

  return (
    <AnimatePresence mode="wait">
      {status === 'success' ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center py-20 gap-6"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ border: '1px solid var(--color-gold)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13L9 17L19 7"
                stroke="var(--color-gold)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2
            className="font-serif text-3xl"
            style={{ color: 'var(--color-cream)' }}
          >
            Vielen Dank!
          </h2>
          <p style={{ color: 'var(--color-sand)', maxWidth: '320px' }}>
            Ihre Anfrage ist eingegangen. Ich melde mich innerhalb von 24 Stunden
            bei Ihnen.
          </p>
          <button
            onClick={() => { setForm(initialForm); setStatus('idle'); }}
            className="btn-ghost mt-4"
          >
            Neue Anfrage
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          className="space-y-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Name + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                className="text-xs tracking-widest uppercase block mb-2"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
                htmlFor="name"
              >
                Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Ihr Name"
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
            <div>
              <label
                className="text-xs tracking-widest uppercase block mb-2"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
                htmlFor="email"
              >
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="ihre@email.de"
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label
              className="text-xs tracking-widest uppercase block mb-2"
              style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
              htmlFor="phone"
            >
              Telefon
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+49 ..."
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          {/* Category + Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                className="text-xs tracking-widest uppercase block mb-2"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
                htmlFor="category"
              >
                Kategorie *
              </label>
              <select
                id="category"
                name="category"
                required
                value={form.category}
                onChange={handleChange}
                style={{ ...inputStyle, appearance: 'none' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
              >
                <option value="" disabled style={{ background: '#111' }}>
                  Bitte wählen
                </option>
                {categories.map((c) => (
                  <option key={c} value={c} style={{ background: '#111' }}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-xs tracking-widest uppercase block mb-2"
                style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
                htmlFor="date"
              >
                Wunschtermin
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              className="text-xs tracking-widest uppercase block mb-2"
              style={{ color: 'var(--color-fog)', letterSpacing: '0.15em' }}
              htmlFor="message"
            >
              Nachricht *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="Erzählen Sie mir von Ihrem Projekt, dem Termin, dem Ort und allem, was wichtig ist..."
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-gold w-full justify-center"
          >
            {status === 'sending' ? (
              <>
                <span
                  className="inline-block w-4 h-4 border border-current border-t-transparent rounded-full animate-spin"
                />
                Sende...
              </>
            ) : (
              'Anfrage absenden'
            )}
          </button>

          <p
            className="text-xs text-center"
            style={{ color: 'var(--color-fog)' }}
          >
            * Pflichtfelder. Ihre Daten werden vertraulich behandelt.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
