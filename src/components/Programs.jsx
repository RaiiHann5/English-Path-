import { ArrowUpRight, Briefcase, MessageCircle, PenLine, Sprout } from 'lucide-react';
import Reveal from './Reveal';

const PROGRAMS = [
  {
    icon: Sprout,
    level: 'Beginner',
    title: 'Beginner English',
    desc: 'Build a strong foundation in vocabulary, grammar, and pronunciation from day one.',
    tag: 'A1–A2',
    color: 'bg-sky',
  },
  {
    icon: MessageCircle,
    level: 'Intermediate',
    title: 'Conversational English',
    desc: 'Gain confidence speaking naturally in everyday situations and social settings.',
    tag: 'A2–B1',
    featured: true,
  },
  {
    icon: Briefcase,
    level: 'Professional',
    title: 'Business English',
    desc: 'Master emails, meetings, negotiations, and presentations for the workplace.',
    tag: 'B1–C1',
    color: 'bg-sky',
  },
  {
    icon: PenLine,
    level: 'Exam Prep',
    title: 'TOEFL / IELTS Preparation',
    desc: 'Targeted strategies and practice tests to help you hit your target score.',
    tag: 'B2–C1',
    color: 'bg-sky',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative bg-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <span className="neo-sm inline-block rotate-1 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
              / programs
            </span>
            <h2 className="mt-4 font-display text-[32px] font-bold leading-tight text-ink sm:text-[38px]">
              Choose the path that fits your goals
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-sm text-[15px] leading-relaxed text-ink/65">
            Every program is a boarding pass to your next level — tear off,
            board, and go.
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">
          {PROGRAMS.map(({ icon: Icon, level, title, desc, tag, featured, color }, i) => (
            <Reveal key={title} delay={i * 80} className="h-full">
              <div
                className={`neo neo-hover group flex h-full flex-col rounded-2xl ${
                  featured ? 'bg-blue text-white' : 'bg-white'
                }`}
                style={{ '--tilt': i % 2 === 0 ? '-1deg' : '1deg' }}
              >
                <div className="flex items-center justify-between p-6 pb-5">
                  <div
                    className={`neo-sm group-wiggle flex h-11 w-11 items-center justify-center rounded-xl ${
                      featured ? 'bg-white' : (color ?? 'bg-sky')
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${featured ? 'text-blue' : 'text-ink'}`}
                      strokeWidth={2}
                    />
                  </div>
                  <span
                    className={`neo-sm rounded-md px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                      featured ? 'bg-red text-white' : 'bg-red-soft text-red-deep'
                    }`}
                  >
                    {level}
                  </span>
                </div>

                <div className="px-6 pb-6">
                  <h3 className="font-display text-[18px] font-bold">{title}</h3>
                  <p
                    className={`mt-2 text-[14px] leading-relaxed ${
                      featured ? 'text-white/80' : 'text-ink/60'
                    }`}
                  >
                    {desc}
                  </p>
                </div>

                {/* boarding-pass perforation */}
                <div
                  className="ticket-notch relative mx-0"
                  style={{ '--notch-bg': featured ? '#1D4FE0' : '#FFFFFF' }}
                >
                  <div
                    className={`border-t-[2.5px] border-dashed ${
                      featured ? 'border-white/40' : 'border-ink/25'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between px-6 py-5">
                  <span
                    className={`font-mono text-[11.5px] font-bold tracking-wide ${
                      featured ? 'text-white/70' : 'text-ink/50'
                    }`}
                  >
                    LVL {tag}
                  </span>
                  <a
                    href="#contact"
                    className={`inline-flex items-center gap-1 text-[13.5px] font-bold transition-colors ${
                      featured ? 'text-white hover:text-sky' : 'text-blue hover:text-red'
                    }`}
                  >
                    Enroll
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
