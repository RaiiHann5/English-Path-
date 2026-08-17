import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const CATEGORIES = [
  'All',
  'Getting started',
  'Billing & payments',
  'Programs & levels',
  'Technical issues',
  'Account settings',
  'Community guidelines',
];

const FAQS = [
  {
    category: 'Getting started',
    q: 'How does the free placement check work?',
    a: 'It takes about 5 minutes and covers grammar, vocabulary, and listening. Your result maps you to a CEFR level (A1–C2) so your first lesson already matches your ability — no guesswork.',
  },
  {
    category: 'Getting started',
    q: 'Do I need any prior English knowledge to start?',
    a: 'Not at all. The Beginner track starts from absolute zero — greetings, everyday phrases, and simple sentence structure — and builds up from there.',
  },
  {
    category: 'Getting started',
    q: 'What does my first week on EnglishPath look like?',
    a: 'You take the placement check, get matched to a program, and unlock your first lessons instantly. Most learners book their first live session within the first few days.',
  },
  {
    category: 'Billing & payments',
    q: 'Is there a free trial?',
    a: 'Yes — you can start learning free with no credit card required. You will be prompted to choose a plan once you want to unlock live speaking sessions.',
  },
  {
    category: 'Billing & payments',
    q: 'Can I cancel anytime?',
    a: 'Yes, subscriptions are month-to-month with no lock-in contract. You can cancel anytime from account settings and keep access until the end of your billing period.',
  },
  {
    category: 'Billing & payments',
    q: 'How do I update my payment method?',
    a: 'Head to Account Settings → Billing to update your card details or switch plans. Changes apply from your next billing cycle.',
  },
  {
    category: 'Billing & payments',
    q: 'Do you offer student or group discounts?',
    a: 'We offer discounted pricing for students with a valid ID and for teams enrolling 5 or more learners. Reach out through the contact page and we will sort you out.',
  },
  {
    category: 'Programs & levels',
    q: 'Can I switch programs after I start?',
    a: 'Yes. You can move between Beginner, Conversational, Business, and Exam Prep at any time from your dashboard — your progress on core skills carries over.',
  },
  {
    category: 'Programs & levels',
    q: 'How do CEFR levels work?',
    a: 'CEFR runs from A1 (beginner) to C2 (mastery). Your placement check result sets your starting level, and you move up as you complete milestone assessments.',
  },
  {
    category: 'Programs & levels',
    q: 'What is included in a subscription?',
    a: 'Every plan includes the full lesson library, progress tracking, and access to live speaking sessions. Higher tiers add more live sessions per week and 1:1 instructor feedback.',
  },
  {
    category: 'Technical issues',
    q: 'What if my live session audio doesn\u2019t work?',
    a: 'Check that your browser has microphone permission enabled, then refresh the session tab. If it still fails, try a different browser — Chrome and Edge tend to work best.',
  },
  {
    category: 'Technical issues',
    q: 'My video keeps freezing during live sessions — what should I do?',
    a: 'This is usually a connection issue. Switch to a wired or stronger Wi-Fi connection, close other bandwidth-heavy apps, and rejoin the session — your progress is saved automatically.',
  },
  {
    category: 'Technical issues',
    q: 'Which browsers and devices are supported?',
    a: 'EnglishPath runs best on the latest Chrome, Edge, or Safari on desktop, tablet, or mobile. We recommend avoiding older browser versions for live video sessions.',
  },
  {
    category: 'Account settings',
    q: 'I forgot my password — what do I do?',
    a: 'Use the "Forgot password" link on the login page to receive a reset link by email. If it doesn\u2019t arrive within a few minutes, check your spam folder or contact support.',
  },
  {
    category: 'Account settings',
    q: 'How do I update my profile or notification preferences?',
    a: 'Go to Account Settings from your dashboard menu to edit your name, photo, and notification preferences at any time.',
  },
  {
    category: 'Account settings',
    q: 'How is my personal data protected?',
    a: 'Your data is encrypted in transit and at rest, and you can control what\u2019s shared from the privacy tab in Account Settings.',
  },
  {
    category: 'Community guidelines',
    q: 'Are instructors native English speakers?',
    a: 'Our instructors are a mix of certified native and bilingual teachers, all trained specifically in teaching English as a second language.',
  },
  {
    category: 'Community guidelines',
    q: 'How big are the live speaking sessions?',
    a: 'Small-group sessions cap at 6 learners so everyone gets real speaking time. 1:1 sessions are also available on select plans.',
  },
  {
    category: 'Community guidelines',
    q: 'What behavior is expected during live classes?',
    a: 'Learners and instructors are expected to be respectful, stay on topic, and give everyone room to practice speaking. Disruptive or disrespectful behavior can result in removal from a session.',
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="neo-flat overflow-hidden rounded-2xl bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
      >
        <span className="font-display text-[15.5px] font-bold text-ink sm:text-[16.5px]">
          {item.q}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-ink/50 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-red' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[14px] leading-relaxed text-ink/65 sm:px-6">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const initialCategory = CATEGORIES.includes(requestedCategory) ? requestedCategory : 'All';

  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    if (CATEGORIES.includes(requestedCategory)) {
      setCategory(requestedCategory);
      setOpenIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <main>
      <PageHeader
        eyebrow="faq"
        title="Frequently asked questions"
        subtitle="Everything you need to know about learning with EnglishPath. Can't find your answer? We're one message away."
      >
        <div className="neo-input mx-auto mt-6 flex max-w-md items-center gap-2.5 rounded-xl bg-white px-4 py-3">
          <Search className="h-4.5 w-4.5 shrink-0 text-ink/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full bg-transparent text-[14.5px] font-medium text-ink outline-none placeholder:text-ink/35"
          />
        </div>
      </PageHeader>

      <section className="relative bg-bg pb-24 lg:pb-32">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <Reveal className="flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border-2 px-4 py-2 text-[13px] font-bold transition-all duration-200 ${
                  category === cat
                    ? 'neo-sm border-ink bg-blue text-white'
                    : 'border-ink/15 bg-white text-ink/60 hover:border-ink/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </Reveal>

          <div className="mt-8 flex flex-col gap-4">
            {filtered.length === 0 ? (
              <Reveal className="neo-flat rounded-2xl bg-white p-8 text-center">
                <p className="text-[14.5px] text-ink/60">
                  No questions match "{query}" — try a different search or{' '}
                  <Link to="/contact" className="font-bold text-blue hover:text-red">
                    contact us
                  </Link>{' '}
                  directly.
                </p>
              </Reveal>
            ) : (
              filtered.map((item, i) => (
                <Reveal key={item.q} delay={Math.min(i, 6) * 50}>
                  <FaqItem
                    item={item}
                    isOpen={openIndex === i}
                    onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                  />
                </Reveal>
              ))
            )}
          </div>

          <Reveal delay={100}>
            <div className="neo mt-14 flex flex-col items-center gap-4 rounded-2xl bg-blue px-7 py-9 text-center text-white sm:flex-row sm:justify-between sm:text-left">
              <div>
                <h3 className="font-display text-[19px] font-bold">Still have questions?</h3>
                <p className="mt-1 text-[13.5px] text-white/75">
                  Our team typically replies within 24 hours.
                </p>
              </div>
              <Link
                to="/contact"
                className="neo-btn inline-flex shrink-0 items-center gap-2 rounded-xl bg-red px-6 py-3 text-[14px] font-bold text-white"
              >
                Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
