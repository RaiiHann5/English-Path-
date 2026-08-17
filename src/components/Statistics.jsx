import Reveal from './Reveal';

const STATS = [
  { value: '12,000+', label: 'Students', color: 'bg-blue' },
  { value: '40+', label: 'Courses', color: 'bg-red' },
  { value: '85+', label: 'Instructors', color: 'bg-sky-deep' },
  { value: '97%', label: 'Satisfaction', color: 'bg-red-deep' },
];

export default function Statistics() {
  return (
    <section className="relative overflow-hidden border-y-[3px] border-ink bg-ink py-20 lg:py-24">
      <div className="stripe-ribbon pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="h-full">
              <div
                className={`neo neo-hover flex h-full flex-col items-center rounded-2xl py-8 text-center text-white ${stat.color}`}
                style={{ '--tilt': i % 2 === 0 ? '-1deg' : '1deg' }}
              >
                <p className="font-display text-[36px] font-bold leading-none tracking-tight sm:text-[44px]">
                  {stat.value}
                </p>
                <p className="mt-3 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-white/80">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
