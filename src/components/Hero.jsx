import {
  ArrowRight,
  BookOpen,
  Gauge,
  MessageCircleMore,
  Sparkle,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

function FloatingDoodle({ className, children, rotate = 0 }) {
  return (
    <div
      className={`animate-float pointer-events-none absolute ${className}`}
      style={{ '--r': `${rotate}deg`, transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
}

const MARQUEE_ITEMS = [
  'NOW ENROLLING',
  'LIVE SPEAKING PRACTICE',
  '12,000+ LEARNERS',
  'NO FLUFF, JUST FLUENCY',
  'CERTIFIED INSTRUCTORS',
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-bg pt-32 pb-0 lg:pt-40">
      <div className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_15%,black,transparent)]" />

      {/* scattered doodles */}
      <FloatingDoodle className="left-[6%] top-[16%] hidden sm:block" rotate={-12}>
        <div className="neo-sm h-10 w-10 rounded-lg bg-panel" />
      </FloatingDoodle>
      <FloatingDoodle className="left-[12%] top-[52%] hidden lg:block" rotate={8}>
        <div className="neo-sm flex h-12 w-12 items-center justify-center rounded-full bg-white">
          <BookOpen className="h-6 w-6 text-blue" strokeWidth={2} />
        </div>
      </FloatingDoodle>
      <FloatingDoodle className="right-[8%] top-[14%] hidden sm:block" rotate={14}>
        <div className="neo-sm h-9 w-9 rounded-full bg-red" />
      </FloatingDoodle>
      <FloatingDoodle className="right-[5%] top-[54%] hidden lg:block" rotate={-10}>
        <div className="neo-sm flex h-12 w-12 items-center justify-center rounded-full bg-white">
          <MessageCircleMore className="h-6 w-6 text-ink" strokeWidth={2} />
        </div>
      </FloatingDoodle>
      <FloatingDoodle className="left-[4%] top-[78%] hidden lg:block" rotate={-8}>
        <Sparkle className="h-6 w-6 text-blue" fill="currentColor" />
      </FloatingDoodle>
      <FloatingDoodle className="right-[15%] top-[80%] hidden sm:block" rotate={12}>
        <Sparkle className="h-5 w-5 text-red" fill="currentColor" />
      </FloatingDoodle>

      <div className="relative mx-auto max-w-4xl px-6 pb-20 text-center lg:px-10 lg:pb-28">
        <Reveal>
          <span className="neo-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-blue">
            <span className="h-2 w-2 rounded-full bg-red" />
            Now enrolling — new cohort weekly
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="relative mx-auto mt-14 max-w-3xl font-display text-[42px] font-bold leading-[1.05] tracking-tight text-ink sm:mt-16 sm:text-[56px] lg:mt-20 lg:text-[66px]">
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[calc(100%+14px)] rotate-[-4deg] whitespace-nowrap rounded-lg border-[2.5px] border-ink bg-red px-3 py-1.5 font-mono text-[12px] font-bold text-white shadow-[3px_3px_0_0_#0E1220] sm:-translate-y-[calc(100%+18px)]">
              no fluff, just fluency
            </span>
            Your Path to Better English{' '}
            <span className="relative inline-block">
              <span className="absolute inset-x-0 bottom-1 -z-10 h-4 -rotate-1 bg-sky sm:h-5" />
              Starts Here.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mx-auto mt-7 max-w-lg text-[17px] leading-relaxed text-ink/70">
            Real instructors, real practice, real progress — one guided
            lesson at a time.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/login"
              className="neo-btn inline-flex items-center justify-center gap-2 rounded-xl bg-red px-7 py-3.5 text-[15px] font-bold text-white"
            >
              Start Learning Free
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <a
              href="#programs"
              className="neo-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-[15px] font-bold text-ink"
            >
              Explore Programs
            </a>
          </div>
        </Reveal>

        <Reveal delay={260}>
        </Reveal>
      </div>

      {/* bento card row */}
      <div className="relative z-10 mx-auto -mb-1 grid max-w-5xl grid-cols-1 gap-6 px-6 pb-4 sm:grid-cols-3 lg:px-10">
        <Reveal delay={80} className="h-full">
          <div
            className="neo neo-hover flex h-full flex-col justify-between rounded-2xl bg-blue-deep p-7 text-white"
            style={{ '--tilt': '-1.2deg' }}
          >
            <span className="inline-flex w-fit -rotate-2 items-center rounded-md border-2 border-white/40 px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-sky">
              Free placement
            </span>
            <div className="mt-8">
              <h3 className="font-display text-[19px] font-bold">Find Your Level</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/70">
                A 5-minute check maps your path from day one.
              </p>
            </div>
            <div className="mt-8 flex h-16 items-end justify-between">
              <Gauge className="h-9 w-9 text-sky" strokeWidth={1.8} />
              <span className="font-mono text-[26px] font-bold leading-none">
                B2
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160} className="h-full">
          <div
            className="neo neo-hover flex h-full flex-col justify-between rounded-2xl bg-white p-7"
            style={{ '--tilt': '0.8deg' }}
          >
            <span className="inline-flex w-fit rotate-1 items-center rounded-md border-2 border-ink px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-ink">
              Live practice
            </span>
            <div className="mt-8">
              <h3 className="font-display text-[19px] font-bold text-ink">
                Speak From Day One
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/60">
                Small-group sessions with certified instructors.
              </p>
            </div>
            <div
              className="ticket-notch relative -mx-7 mt-6 border-t-[2.5px] border-dashed border-ink/30 pt-6"
              style={{ '--notch-bg': '#E7F2FF' }}
            >
              <div className="relative flex h-10 items-center justify-center">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="neo-sm absolute h-9 w-9 rounded-lg bg-sky"
                    style={{
                      transform: `rotate(${(i - 1) * 10}deg) translateX(${(i - 1) * 22}px)`,
                      zIndex: 3 - Math.abs(i - 1),
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={240} className="h-full">
          <div
            className="neo neo-hover flex h-full flex-col justify-between rounded-2xl bg-red p-7 text-white"
            style={{ '--tilt': '-0.9deg' }}
          >
            <span className="inline-flex w-fit -rotate-1 items-center rounded-md border-2 border-white/50 px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-white">
              Daily streaks
            </span>
            <div className="mt-8">
              <h3 className="font-display text-[19px] font-bold">Earn as You Learn</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/80">
                Stay consistent and unlock milestones every week.
              </p>
            </div>
            <div className="mt-8 flex h-16 items-end justify-between">
              <Trophy className="h-9 w-9 text-white" strokeWidth={1.8} />
              <span className="font-mono text-[26px] font-bold leading-none">
                +38%
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* marquee strip — the site's signature caution-tape divider, two
          tiers: a compact badge ticker on top, a bold headline ticker
          scrolling the opposite way underneath. Kept perfectly level (no
          rotation) since a tilted two-row block is tall enough to poke
          into whatever section comes next. */}
      <div className="relative mt-16 mb-2">
        <div className="neo-flat w-full overflow-hidden bg-blue">
          <div className="marquee-track py-3">
            {[0, 1].map((rep) => (
              <div key={rep} className="flex shrink-0 items-center">
                {MARQUEE_ITEMS.map((item, i) => (
                  <span
                    key={`${rep}-${i}`}
                    className="mx-4 flex items-center gap-4 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-white"
                  >
                    {item}
                    <Sparkle className="h-3.5 w-3.5 text-sky" fill="currentColor" />
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="border-t-[3px] border-ink bg-red">
            <div className="marquee-track marquee-track-reverse py-2.5">
              {[0, 1].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center">
                  {MARQUEE_ITEMS.map((item, i) => (
                    <span
                      key={`${rep}-${i}`}
                      className="mx-5 flex items-center gap-5 font-display text-[28px] font-extrabold uppercase leading-none tracking-tight text-white sm:text-[36px]"
                    >
                      {item}
                      <span className="h-2 w-2 shrink-0 rounded-full bg-ink" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
