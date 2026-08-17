import { CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

const BLOCKS = [
  {
    eyebrow: 'Guided curriculum',
    title: 'A structured path, not a random playlist of lessons',
    desc: 'Every lesson builds on the last. EnglishPath maps out a clear route from your current level to your goal, so you always know what to learn next and why it matters.',
    points: ['Placement-based lesson plans', 'Clear milestones for every level', 'Progress that carries between devices'],
    visual: 'curriculum',
  },
  {
    eyebrow: 'Live conversation practice',
    title: 'Speak from your very first week',
    desc: 'Language sticks when you use it. Small-group and 1:1 sessions with real instructors give you a safe space to practice speaking, get corrected, and build confidence fast.',
    points: ['Weekly live speaking sessions', 'Feedback from certified instructors', 'Flexible booking around your day'],
    visual: 'conversation',
  },
  {
    eyebrow: 'Smart progress tracking',
    title: 'See exactly how far you have come',
    desc: 'Detailed progress reports break down your listening, speaking, reading, and writing skills, so improvement feels visible, not abstract.',
    points: ['Skill-by-skill progress reports', 'Personalised review recommendations', 'Streaks that keep you consistent'],
    visual: 'progress',
  },
];

function Visual({ kind }) {
  if (kind === 'curriculum') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center gap-3 p-8">
        {['Foundations', 'Everyday Grammar', 'Conversation Skills', 'Fluency Lab'].map(
          (label, i) => (
            <div
              key={label}
              className="neo-sm flex items-center gap-4 rounded-xl bg-white p-4"
              style={{ marginLeft: i * 14 }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky text-[12px] font-bold text-ink">
                {i + 1}
              </span>
              <span className="text-[13.5px] font-bold text-ink">
                {label}
              </span>
              {i === 1 && (
                <span className="ml-auto rounded-full border-2 border-red-deep bg-red-soft px-2.5 py-0.5 text-[10.5px] font-bold text-red-deep">
                  In progress
                </span>
              )}
            </div>
          )
        )}
      </div>
    );
  }

  if (kind === 'conversation') {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-3 p-8">
        <div className="neo-sm max-w-[75%] rounded-2xl rounded-tl-sm bg-white p-4 text-[13.5px] font-semibold text-ink">
          How would you describe your ideal weekend?
        </div>
        <div className="neo-sm ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-blue p-4 text-[13.5px] font-semibold text-white">
          I'd probably spend it hiking, then relax with a good book.
        </div>
        <div className="neo-sm max-w-[70%] rounded-2xl rounded-tl-sm bg-white p-4 text-[13.5px] font-semibold text-ink">
          Great use of &ldquo;probably&rdquo; — nicely done!
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 p-8">
      {[
        { label: 'Speaking', value: 82 },
        { label: 'Listening', value: 74 },
        { label: 'Writing', value: 63 },
      ].map((row) => (
        <div key={row.label}>
          <div className="mb-2 flex items-center justify-between text-[12.5px] font-bold text-ink">
            <span>{row.label}</span>
            <span className="text-blue">{row.value}%</span>
          </div>
          <div className="neo-sm h-3 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-red transition-[width] duration-700"
              style={{ width: `${row.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LearningExperience() {
  return (
    <section id="features" className="relative bg-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="neo-sm inline-block rotate-2 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
            / learning experience
          </span>
          <h2 className="mt-4 font-display text-[32px] font-bold leading-tight text-ink sm:text-[38px]">
            Learning that actually fits how English is used
          </h2>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24">
          {BLOCKS.map((block, i) => (
            <Reveal
              key={block.title}
              as="div"
              className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="max-w-lg">
                <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-red">
                  {block.eyebrow}
                </span>
                <h3 className="mt-3 font-display text-[24px] font-bold leading-snug text-ink sm:text-[27px]">
                  {block.title}
                </h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-ink/65">
                  {block.desc}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {block.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue" />
                      <span className="text-[14.5px] font-medium text-ink/80">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="neo neo-hover relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-bg-soft"
                style={{ '--tilt': i % 2 === 0 ? '-0.6deg' : '0.6deg' }}
              >
                <Visual kind={block.visual} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
