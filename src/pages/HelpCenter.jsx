import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CreditCard,
  LayoutDashboard,
  Lightbulb,
  MessageCircleMore,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const TOPICS = [
  {
    icon: Rocket,
    title: 'Getting started',
    desc: 'Placement checks, choosing a program, and your first week on EnglishPath.',
    articles: 12,
    color: 'bg-blue',
  },
  {
    icon: CreditCard,
    title: 'Billing & payments',
    desc: 'Plans, invoices, refunds, and updating your payment method.',
    articles: 9,
    color: 'bg-red',
  },
  {
    icon: LayoutDashboard,
    title: 'Programs & levels',
    desc: 'How CEFR levels work and switching between learning tracks.',
    articles: 8,
    color: 'bg-sky-deep',
  },
  {
    icon: Wifi,
    title: 'Technical issues',
    desc: 'Audio, video, and connection troubleshooting for live sessions.',
    articles: 11,
    color: 'bg-red-deep',
  },
  {
    icon: Settings,
    title: 'Account settings',
    desc: 'Profile, notifications, password, and privacy controls.',
    articles: 7,
    color: 'bg-blue-deep',
  },
  {
    icon: ShieldCheck,
    title: 'Community guidelines',
    desc: 'What to expect in live classes and how we keep them respectful.',
    articles: 5,
    color: 'bg-sky-deep',
  },
];

const POPULAR = [
  'How does the free placement check work?',
  'Can I cancel my subscription anytime?',
  'What if my live session audio doesn\u2019t work?',
  'How do I switch from Beginner to Conversational?',
  'How do I reset a forgotten password?',
];

export default function HelpCenter() {
  const [query, setQuery] = useState('');

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOPICS;
    return TOPICS.filter(
      (t) => t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main>
      <PageHeader
        eyebrow="help center"
        title="How can we help?"
        subtitle="Browse topics below, or search for what you're stuck on."
      >
        <div className="neo-input mx-auto mt-6 flex max-w-md items-center gap-2.5 rounded-xl bg-white px-4 py-3">
          <Search className="h-4.5 w-4.5 shrink-0 text-ink/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help topics..."
            className="w-full bg-transparent text-[14.5px] font-medium text-ink outline-none placeholder:text-ink/35"
          />
        </div>
      </PageHeader>

      <section className="relative bg-bg pb-20 lg:pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          {filteredTopics.length === 0 ? (
            <Reveal className="neo-flat rounded-2xl bg-white p-8 text-center">
              <p className="text-[14.5px] text-ink/60">
                No topics match "{query}" — try the{' '}
                <Link to="/faq" className="font-bold text-blue hover:text-red">
                  FAQ
                </Link>{' '}
                or{' '}
                <Link to="/contact" className="font-bold text-blue hover:text-red">
                  contact us
                </Link>
                .
              </p>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTopics.map((topic, i) => (
                <Reveal key={topic.title} delay={(i % 3) * 80}>
                  <Link
                    to={`/faq?category=${encodeURIComponent(topic.title)}`}
                    className="neo neo-hover group flex h-full flex-col rounded-2xl bg-white p-6"
                    style={{ '--tilt': i % 2 === 0 ? '-0.8deg' : '0.8deg' }}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`neo-sm group-wiggle flex h-11 w-11 items-center justify-center rounded-xl ${topic.color}`}
                      >
                        <topic.icon className="h-5 w-5 text-white" strokeWidth={2} />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue" />
                    </div>
                    <h3 className="mt-5 font-display text-[16.5px] font-bold text-ink">
                      {topic.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink/60">
                      {topic.desc}
                    </p>
                    <span className="mt-4 font-mono text-[11px] font-bold uppercase tracking-wide text-ink/40">
                      {topic.articles} articles
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative bg-bg-soft py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Reveal>
              <span className="neo-sm inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
                <Lightbulb className="h-3.5 w-3.5" />
                Popular right now
              </span>
              <h2 className="mt-4 font-display text-[26px] font-bold leading-tight text-ink sm:text-[30px]">
                Frequently viewed articles
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {POPULAR.map((q) => (
                  <li key={q}>
                    <Link
                      to="/faq"
                      className="neo-flat neo-hover flex items-center justify-between gap-3 rounded-xl bg-white px-5 py-4"
                    >
                      <span className="text-[14px] font-semibold text-ink">{q}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/40" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div className="neo flex h-full flex-col justify-between rounded-2xl bg-red p-7 text-white sm:p-9">
                <div>
                  <div className="neo-sm flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                    <MessageCircleMore className="h-6 w-6 text-red" />
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-bold">
                    Can't find what you need?
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                    Our support team is real people who actually know the
                    product — reach out and we'll sort it out together.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="neo-btn inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-[14px] font-bold text-ink"
                  >
                    Contact support
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/70">
                    <BadgeCheck className="h-4 w-4" />
                    Avg. reply under 24h
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
