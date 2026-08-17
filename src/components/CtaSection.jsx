import { ArrowRight, Sparkle } from 'lucide-react';
import Reveal from './Reveal';

export default function CtaSection() {
  return (
    <section id="contact" className="relative bg-bg-soft py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="neo-lg relative overflow-hidden rounded-[2rem] bg-blue px-8 py-16 text-center sm:px-16 lg:py-20">
          <div className="grid-paper pointer-events-none absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />

          <Sparkle
            className="animate-float pointer-events-none absolute left-[8%] top-[18%] h-6 w-6 text-sky"
            fill="currentColor"
            style={{ '--r': '-8deg' }}
          />
          <Sparkle
            className="animate-float pointer-events-none absolute right-[10%] top-[24%] h-5 w-5 text-red"
            fill="currentColor"
            style={{ '--r': '10deg' }}
          />
          <Sparkle
            className="animate-float pointer-events-none absolute bottom-[16%] left-[14%] h-4 w-4 text-white"
            fill="currentColor"
            style={{ '--r': '6deg' }}
          />

          <div className="relative">
            <span className="neo-sm inline-flex -rotate-2 items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-blue">
              Join EnglishPath today
            </span>
            <h2 className="mx-auto mt-6 max-w-xl font-display text-[32px] font-bold leading-tight text-white sm:text-[40px]">
              Ready to Take the Next Step?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-white/80">
              Start your first lesson today and see how far consistent
              practice can take you.
            </p>
            <a
              href="#programs"
              className="neo-btn mt-9 inline-flex items-center gap-2 rounded-xl bg-red px-8 py-4 text-[15px] font-bold text-white"
            >
              Start Your English Journey
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
