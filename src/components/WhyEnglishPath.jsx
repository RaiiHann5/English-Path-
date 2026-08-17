import { Compass, GraduationCap, MessagesSquare, Timer } from 'lucide-react';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: MessagesSquare,
    title: 'Interactive Learning',
    desc: 'Practice through real conversations, quizzes, and voice exercises instead of passive reading.',
    color: 'bg-blue',
  },
  {
    icon: GraduationCap,
    title: 'Expert Instructors',
    desc: 'Learn from certified native and bilingual teachers who tailor every lesson to your goals.',
    color: 'bg-red',
  },
  {
    icon: Timer,
    title: 'Flexible Learning',
    desc: 'Study on your own schedule with bite-sized lessons that fit around work, school, or travel.',
    color: 'bg-sky-deep',
  },
  {
    icon: Compass,
    title: 'Practical English',
    desc: 'Focus on real-world skills, workplace conversations, travel, exams, and everyday fluency.',
    color: 'bg-red-deep',
  },
];

export default function WhyEnglishPath() {
  return (
    <section id="about" className="relative bg-bg-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="neo-sm inline-block -rotate-2 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
            / why englishpath
          </span>
          <h2 className="mt-5 font-display text-[32px] font-bold leading-tight text-ink sm:text-[38px]">
            A learning experience built around you
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink/65">
            Every part of EnglishPath is designed to keep you engaged,
            supported, and moving forward, one confident step at a time.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <Reveal key={title} delay={i * 80} className="h-full">
              <div
                className="neo neo-hover group flex h-full flex-col rounded-2xl bg-white p-6"
                style={{ '--tilt': i % 2 === 0 ? '-1deg' : '1deg' }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`neo-sm group-wiggle flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[13px] font-bold text-ink/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-bold text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/60">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
