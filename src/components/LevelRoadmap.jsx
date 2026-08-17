import { Flag, MapPin, Sparkle, Star } from 'lucide-react';
import useHorizontalScroll from '../hooks/useHorizontalScroll';
import Reveal from './Reveal';

const LEVELS = [
  {
    code: 'A1',
    title: 'Absolute Beginner',
    desc: 'Basic greetings, everyday phrases, and simple present-tense sentences.',
    color: 'bg-sky',
    text: 'text-ink',
  },
  {
    code: 'A2',
    title: 'Elementary',
    desc: 'Talk about routines, family, and simple past experiences with ease.',
    color: 'bg-blue',
    text: 'text-white',
  },
  {
    code: 'B1',
    title: 'Intermediate',
    desc: 'Hold conversations on familiar topics and handle most travel situations.',
    color: 'bg-red',
    text: 'text-white',
    featured: true,
  },
  {
    code: 'B2',
    title: 'Upper Intermediate',
    desc: 'Discuss abstract ideas and follow complex arguments in your field.',
    color: 'bg-blue-deep',
    text: 'text-white',
  },
  {
    code: 'C1',
    title: 'Advanced',
    desc: 'Communicate fluently and spontaneously for work, study, and exams.',
    color: 'bg-red-deep',
    text: 'text-white',
  },
  {
    code: 'C2',
    title: 'Mastery',
    desc: 'Understand virtually everything and express nuance like a native speaker.',
    color: 'bg-ink',
    text: 'text-white',
    final: true,
  },
];

export default function LevelRoadmap() {
  const { sectionRef, trackRef, progress } = useHorizontalScroll();

  return (
    <section
      ref={sectionRef}
      className="relative bg-bg-soft"
      style={{ height: 'calc(100vh + 190vh)' }}
    >
      {/* header + footer are shrink-0 so they can never be pushed off-screen —
          only the card row (flex-1) resizes to whatever room is left,
          which keeps this section safe on short/laptop viewports. */}
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="grid-paper pointer-events-none absolute inset-0 opacity-40" />

        <Reveal className="relative mx-auto w-full max-w-2xl shrink-0 px-6 pt-20 text-center sm:pt-24">
          <span className="neo-sm inline-block -rotate-1 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
            / your level roadmap
          </span>
          <h2 className="mt-3 font-display text-[24px] font-bold leading-tight text-ink sm:mt-4 sm:text-[34px]">
            Six levels. One clear path to fluency.
          </h2>
          <p className="mt-2 hidden text-[14.5px] text-ink/60 sm:block sm:text-[15.5px]">
            Keep scrolling — the roadmap moves with you.
          </p>
        </Reveal>

        <div className="relative flex flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-center gap-0 pl-[6vw] will-change-transform"
          >
            {LEVELS.map((level, i) => (
              <div key={level.code} className="flex items-center">
                <div
                  className={`neo relative flex shrink-0 flex-col justify-between rounded-2xl p-5 sm:p-6 ${level.color} ${level.text}`}
                  style={{
                    height: 'clamp(190px, 34vh, 300px)',
                    width: 'clamp(170px, 22vw, 260px)',
                    transform: `rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)`,
                  }}
                >
                  {level.featured && (
                    <span className="neo-sm absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-red sm:-top-4 sm:px-3 sm:text-[10.5px]">
                      Most popular
                    </span>
                  )}
                  <div className="flex items-start justify-between">
                    <span className="font-display text-[26px] font-extrabold leading-none sm:text-[34px]">
                      {level.code}
                    </span>
                    {level.final ? (
                      <Flag className="h-5 w-5 opacity-80 sm:h-6 sm:w-6" />
                    ) : (
                      <MapPin className="h-5 w-5 opacity-70 sm:h-6 sm:w-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-bold sm:text-[17px]">
                      {level.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-[12px] leading-relaxed opacity-80 sm:mt-2 sm:text-[13px]">
                      {level.desc}
                    </p>
                  </div>
                </div>

                {i < LEVELS.length - 1 && (
                  <svg
                    width="56"
                    height="40"
                    viewBox="0 0 72 40"
                    fill="none"
                    className="mx-1 shrink-0 sm:mx-2 sm:w-[72px]"
                  >
                    <path
                      d={i % 2 === 0 ? 'M2 10 Q 36 -6 70 20' : 'M2 30 Q 36 46 70 10'}
                      stroke="#0E1220"
                      strokeWidth="2.5"
                      strokeDasharray="1 10"
                      strokeLinecap="round"
                    />
                    <Sparkle
                      className="translate-x-[28px] translate-y-[10px] text-red"
                      width={14}
                      height={14}
                      fill="currentColor"
                    />
                  </svg>
                )}
              </div>
            ))}

            {/* end-of-track cap so the last card doesn't hug the edge */}
            <div
              className="neo-sm ml-4 flex shrink-0 -rotate-3 flex-col items-center justify-center gap-1 rounded-2xl bg-white sm:ml-6"
              style={{ height: 'clamp(76px, 12vh, 100px)', width: 'clamp(76px, 12vh, 100px)' }}
            >
              <Star className="h-4 w-4 text-red sm:h-5 sm:w-5" fill="currentColor" />
              <span className="font-mono text-[9px] font-bold uppercase text-ink/60 sm:text-[10px]">
                Fluent!
              </span>
            </div>
            <div className="w-[6vw] shrink-0" />
          </div>
        </div>

        {/* progress rail */}
        <div className="relative z-10 shrink-0 pb-8 sm:pb-10">
          <div className="relative mx-auto h-2 w-[min(520px,80vw)] overflow-hidden rounded-full border-2 border-ink bg-white">
            <div
              className="h-full rounded-full bg-red transition-[width] duration-75 ease-linear"
              style={{ width: `${Math.max(progress * 100, 4)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
