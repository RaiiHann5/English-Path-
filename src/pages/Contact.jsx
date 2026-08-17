import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircleMore,
  Sparkles,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const TOPICS = ['General question', 'Programs & pricing', 'Billing', 'Technical issue', 'Partnership'];

const INFO_CARDS = [
  {
    icon: Mail,
    title: 'Email us',
    lines: ['support@englishpath.com', 'We reply within 24 hours'],
    color: 'bg-blue',
  },
  {
    icon: MessageCircleMore,
    title: 'Live chat',
    lines: ['Mon – Fri, 8am – 8pm', 'Look for the chat bubble in-app'],
    color: 'bg-red',
  },
  {
    icon: MapPin,
    title: 'Community',
    lines: ['Join learners worldwide', '@englishpath on socials'],
    color: 'bg-sky-deep',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || !form.message.trim()) {
      setError('Please fill in your name, a valid email, and a message.');
      return;
    }
    setError('');
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1000);
  };

  return (
    <main>
      <PageHeader
        eyebrow="contact us"
        title="Let's talk."
        subtitle="Questions about programs, pricing, or your account? Our team usually replies within a day."
      />

      <section className="relative bg-bg pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:px-10">
          {/* info column */}
          <div className="flex flex-col gap-5">
            {INFO_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div
                  className="neo neo-hover flex items-start gap-4 rounded-2xl bg-white p-5"
                  style={{ '--tilt': i % 2 === 0 ? '-0.6deg' : '0.6deg' }}
                >
                  <div className={`neo-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.color}`}>
                    <card.icon className="h-5 w-5 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-ink">{card.title}</h3>
                    {card.lines.map((line) => (
                      <p key={line} className="mt-0.5 text-[13.5px] text-ink/60">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <div className="neo-flat flex items-center gap-3 rounded-2xl bg-blue-deep p-5 text-white">
                <Clock className="h-5 w-5 shrink-0 text-sky" />
                <p className="text-[13px] leading-relaxed">
                  Looking for a quick answer instead? Check the{' '}
                  <Link to="/faq" className="font-bold text-sky hover:text-white">
                    FAQ
                  </Link>{' '}
                  or the{' '}
                  <Link to="/help-center" className="font-bold text-sky hover:text-white">
                    Help Center
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          {/* form column */}
          <Reveal delay={120}>
            <div className="neo relative overflow-hidden rounded-2xl bg-white p-7 sm:p-9">
              {status === 'sent' ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="neo relative flex h-16 w-16 items-center justify-center rounded-full bg-blue">
                    <Check className="h-7 w-7 text-white" strokeWidth={3} />
                    <span
                      className="animate-float absolute -right-2 -top-2"
                      style={{ '--r': '10deg' }}
                    >
                      <Sparkles className="h-5 w-5 text-red" />
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[22px] font-bold text-ink">
                    Message sent!
                  </h2>
                  <p className="mt-2 max-w-xs text-[14px] text-ink/60">
                    Thanks, {form.name.split(' ')[0]}. We'll get back to you at{' '}
                    <span className="font-semibold text-ink">{form.email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
                      setStatus('idle');
                    }}
                    className="neo-btn mt-7 inline-flex items-center gap-2 rounded-xl bg-red px-6 py-3 text-[14px] font-bold text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="font-display text-[20px] font-bold text-ink">
                    Send us a message
                  </h2>
                  <p className="mt-1 text-[13.5px] text-ink/55">
                    Fill in the form and we'll follow up by email.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="neo-input rounded-xl bg-bg-soft px-4 py-3">
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-ink/45">
                        Name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="mt-0.5 w-full bg-transparent text-[14.5px] font-medium text-ink outline-none placeholder:text-ink/30"
                      />
                    </div>
                    <div className="neo-input rounded-xl bg-bg-soft px-4 py-3">
                      <label className="block text-[11px] font-bold uppercase tracking-wide text-ink/45">
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@email.com"
                        className="mt-0.5 w-full bg-transparent text-[14.5px] font-medium text-ink outline-none placeholder:text-ink/30"
                      />
                    </div>
                  </div>

                  <div className="neo-input mt-4 rounded-xl bg-bg-soft px-4 py-3">
                    <label className="block text-[11px] font-bold uppercase tracking-wide text-ink/45">
                      Topic
                    </label>
                    <select
                      name="topic"
                      value={form.topic}
                      onChange={handleChange}
                      className="mt-0.5 w-full bg-transparent text-[14.5px] font-medium text-ink outline-none"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="neo-input mt-4 rounded-xl bg-bg-soft px-4 py-3">
                    <label className="block text-[11px] font-bold uppercase tracking-wide text-ink/45">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="How can we help?"
                      className="mt-0.5 w-full resize-none bg-transparent text-[14.5px] font-medium text-ink outline-none placeholder:text-ink/30"
                    />
                  </div>

                  {error && (
                    <p className="mt-3 text-[13px] font-semibold text-red-deep">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="neo-btn group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-red px-6 py-3.5 text-[15px] font-bold text-white disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'sending' ? (
                      <Loader2 className="spin-slow h-4.5 w-4.5" />
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
