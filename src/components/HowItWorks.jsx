import { ClipboardList, MessageSquareText, Rocket, Timer } from 'lucide-react';
import Reveal from './Reveal';

const STEPS = [
  {
    icon: ClipboardList,
    title: 'Choose Your Program',
    desc: 'Take a quick placement check and pick the path that matches your goals.',
    color: 'bg-blue',
  },
  {
    icon: Timer,
    title: 'Learn at Your Pace',
    desc: 'Move through structured lessons whenever it suits your schedule.',
    color: 'bg-red',
  },
  {
    icon: MessageSquareText,
    title: 'Practice Your Skills',
    desc: 'Apply what you learn in live conversations and guided exercises.',
    color: 'bg-sky-deep',
  },
  {
    icon: Rocket,
    title: 'Improve Your English',
    desc: 'Track your progress and grow steadily toward real fluency.',
    color: 'bg-red-deep',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-bg-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="neo-sm inline-block -rotate-1 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
            / how it works
          </span>
          <h2 className="mt-4 font-display text-[32px] font-bold leading-tight text-ink sm:text-[38px]">
            Four steps on your EnglishPath
          </h2>
        </Reveal>

        <div className="relative mt-20">
          {/* connecting path — desktop */}
          <svg
            className="pointer-events-none absolute left-0 right-0 top-9 hidden w-full lg:block"
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M100 20 C 300 -10, 400 50, 600 20 S 900 -10, 1100 20"
              stroke="#0E1220"
              strokeWidth="2.5"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map(({ icon: Icon, title, desc, color }, i) => (
              <Reveal
                key={title}
                delay={i * 90}
                className="relative flex flex-col items-center text-center"
              >
                <div className="neo relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white">
                  <Icon className="h-7 w-7 text-ink" strokeWidth={2} />
                  <span
                    className={`neo-sm absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full font-mono text-[12px] font-bold text-white ${color}`}
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[16.5px] font-bold text-ink">
                  {title}
                </h3>
                <p className="mt-2 max-w-[220px] text-[14px] leading-relaxed text-ink/60">
                  {desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
