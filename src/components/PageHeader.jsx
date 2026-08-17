import Reveal from './Reveal';

/**
 * Shared top-of-page intro used by the standalone content pages
 * (Contact, FAQ, Help Center, Copyright) so they open with the same
 * badge + big-title rhythm as the section headers on the homepage.
 */
export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-bg pb-16 pt-32 lg:pt-40">
      <div className="grid-paper pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <span className="neo-sm inline-block -rotate-2 rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-blue">
            / {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-5 font-display text-[36px] font-bold leading-tight text-ink sm:text-[46px]">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink/65">
              {subtitle}
            </p>
          </Reveal>
        )}
        {children && <Reveal delay={200}>{children}</Reveal>}
      </div>
    </section>
  );
}
